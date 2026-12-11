"""
Importe l'inventaire du pro shop (fichier Excel du club) dans src/data/proshop.json.

    python3 scripts/import-inventaire.py chemin/vers/Inventaire_raquettes_chaussures.xlsx

Onglets attendus : « Raquettes padel » et « Chaussures », colonnes
Marque, Désignation, Quantité, SKU, url_esprit, url_french, prix_initial, prix_reduit, Réduction %.
Prix affiché = prix_reduit (ou prix_initial s'il est vide) ; prix_initial barré s'il y a une réduction.
Les photos des raquettes viennent du classeur d'essai (src/data/raquettes-test.json).
Nécessite openpyxl (pip install openpyxl).
"""
import json, re, sys, unicodedata, datetime
from pathlib import Path
import openpyxl

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'src/data/proshop.json'
TEST = json.loads((ROOT / 'src/data/raquettes-test.json').read_text())


def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower().replace('+', ' plus ')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def num(v):
    if v in (None, ''):
        return None
    return round(float(str(v).replace(',', '.').replace('€', '').strip()), 2)


def brand_name(b):
    b = b.strip()
    return b if not b.isupper() else b.title()


def prices(r):
    initial, reduced = num(r['prix_initial']), num(r['prix_reduit'])
    if reduced and initial and reduced < initial:
        return reduced, initial, round((1 - reduced / initial) * 100)
    return initial or reduced, None, None


def handle(url):
    return url.rstrip('/').split('/')[-1] if url else None


def sheet(wb, name):
    ws = wb[name]
    rows = list(ws.iter_rows(values_only=True))
    head = [str(h).strip() if h else '' for h in rows[0]]
    return [dict(zip(head, r)) for r in rows[1:] if r[1]]


wb = openpyxl.load_workbook(sys.argv[1], data_only=True)
test = {(t['brand'].lower(), t['model'].strip().lower()): t for t in TEST}

rackets = []
for r in sheet(wb, 'Raquettes padel'):
    brand = brand_name(r['Marque'])
    model = str(r['Désignation']).strip()
    t = test.get((brand.lower(), model.lower()))
    price, was, off = prices(r)
    rackets.append({
        'brand': t['brand'] if t else brand, 'model': model,
        'slug': t['slug'] if t else slug(f'{brand} {model}'),
        'trial': bool(t), 'qty': int(r['Quantité'] or 0),
        'price': price, 'was': was, 'off': off,
    })

# Chaussures : une ligne par pointure, regroupées par modèle.
SIZE = re.compile(r'\s+(\d{2})(?:\s*(½|1/2|1/3|2/3))?$')
FRAC = {'½': '½', '1/2': '½', '1/3': '⅓', '2/3': '⅔', None: ''}
shoes = {}
for r in sheet(wb, 'Chaussures'):
    brand = brand_name(r['Marque'])
    des = str(r['Désignation']).strip()
    m = SIZE.search(des)
    model = des[:m.start()].strip() if m else des
    size = (m.group(1) + FRAC[m.group(2)]) if m else ''
    price, was, off = prices(r)
    h = handle(r.get('url_esprit'))
    key = (brand.lower(), model.lower())
    s = shoes.setdefault(key, {
        'brand': brand, 'model': model, 'slug': slug(f'{brand} {model}'),
        'gender': 'Femme' if (h and '-femme-' in h) or re.search(r'\b(W|WOMEN)\b', model) else ('Homme' if h else ''),
        'price': price, 'was': was, 'off': off, 'sizes': [], 'handle': h,
    })
    s['sizes'].append({'size': size, 'qty': int(r['Quantité'] or 0)})

def size_key(x):
    v = x['size']
    return float(v[:2] or 0) + {'½': .5, '⅓': .33, '⅔': .66}.get(v[2:], 0)

for s in shoes.values():
    s['sizes'].sort(key=size_key)
    s['qty'] = sum(x['qty'] for x in s['sizes'])

data = {
    'updated': datetime.date.today().isoformat(),
    'rackets': rackets,
    'shoes': list(shoes.values()),
}
OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
print(f"{len(rackets)} raquettes, {len(shoes)} modèles de chaussures → {OUT.relative_to(ROOT)}")
