/**
 * Inventaire du pro shop : lecture du Google Sheet du club (onglets « Raquettes padel » et « Chaussures »)
 * et mise en forme pour le site. Utilisé au build (scripts/proshop-sheet.mjs) et par le serveur
 * (API panier et prix à jour), d'où le JavaScript simple.
 *
 * Colonnes attendues (ligne 1) : Marque, Désignation, Quantité, prix_initial, prix_reduit
 * (url_esprit sert à repérer les chaussures femme ; photo = lien d'une image, téléchargée au build ;
 * SKU, url_french et les autres colonnes sont ignorées).
 * Prix affiché = prix_reduit, ou prix_initial s'il est vide ; prix_initial barré s'il y a une réduction.
 */

/** Google Sheet de l'inventaire. Pour changer de tableau : variable PROSHOP_SHEET_ID (padel-config.php chez OVH, et variable GitHub pour la construction) ou cette valeur. */
export const SHEET_ID = (typeof process !== 'undefined' && process.env?.PROSHOP_SHEET_ID) || '1_nCSHpN0MVXOKwAHqcOZhKJISdJ6Ae0g-1urpwToUAg';
export const TABS = { rackets: 'Raquettes padel', shoes: 'Chaussures' };

export const sheetCsvUrl = (tab, id = SHEET_ID, range = '') =>
  `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}${range ? `&range=${range}` : ''}`;

/** La ligne d'en-têtes contient au moins Marque et Désignation. */
const hasHeader = (rows) => {
  const head = (rows[0] ?? []).map((h) => h.trim().toLowerCase());
  return head.includes('marque') && head.includes('désignation');
};

/** CSV → tableau de lignes (gère les guillemets et les retours à la ligne dans les cellules). */
export function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

/** « 1 234,50 € », « 225.9 », « 59,90 » → nombre */
export function num(v) {
  if (v == null) return null;
  const s = String(v).replace(/[\s  €]/g, '').replace(',', '.');
  if (s === '') return null;
  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
}

const slugify = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const brandName = (b) => { b = b.trim(); return b === b.toUpperCase() ? b.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase()) : b; };

function prices(initialRaw, reducedRaw) {
  const initial = num(initialRaw), reduced = num(reducedRaw);
  if (reduced && initial && reduced < initial) return { price: reduced, was: initial, off: Math.round((1 - reduced / initial) * 100) };
  return { price: initial ?? reduced, was: null, off: null };
}

function records(rows) {
  const [head, ...body] = rows;
  const idx = (name) => head.findIndex((h) => h.trim().toLowerCase() === name.toLowerCase());
  const col = { brand: idx('Marque'), model: idx('Désignation'), qty: idx('Quantité'), initial: idx('prix_initial'), reduced: idx('prix_reduit'), url: idx('url_esprit'), photo: idx('photo') };
  if (col.brand < 0 || col.model < 0 || col.qty < 0 || col.initial < 0) throw new Error('colonnes Marque, Désignation, Quantité ou prix_initial introuvables');
  return body
    .map((r) => ({ brand: r[col.brand] ?? '', model: (r[col.model] ?? '').trim(), qty: Math.max(0, Math.round(num(r[col.qty]) ?? 0)), initial: r[col.initial], reduced: col.reduced >= 0 ? r[col.reduced] : '', url: col.url >= 0 ? r[col.url] ?? '' : '', photo: col.photo >= 0 ? (r[col.photo] ?? '').trim() : '' }))
    .filter((r) => r.brand.trim() && r.model);
}

const SIZE = /\s+(\d{2})(?:\s*(½|1\/2|1\/3|2\/3))?$/;
const FRAC = { '½': '½', '1/2': '½', '1/3': '⅓', '2/3': '⅔' };
const sizeValue = (s) => parseFloat(s) + ({ '½': 0.5, '⅓': 0.33, '⅔': 0.66 }[s.slice(2)] ?? 0);

/**
 * Lignes des deux onglets → données du site (même forme que src/data/proshop.json).
 * `test` : classeur des raquettes d'essai (photos), pour retrouver le « slug » de chaque raquette.
 */
export function buildShop(racketRows, shoeRows, test) {
  const binder = new Map(test.map((t) => [`${t.brand.toLowerCase()}|${t.model.trim().toLowerCase()}`, t]));
  const rackets = records(racketRows).map((r) => {
    const brand = brandName(r.brand);
    const t = binder.get(`${brand.toLowerCase()}|${r.model.toLowerCase()}`);
    return { brand: t ? t.brand : brand, model: r.model, slug: t ? t.slug : slugify(`${brand} ${r.model}`), trial: Boolean(t), qty: r.qty, ...prices(r.initial, r.reduced), ...(r.photo ? { photo: r.photo } : {}) };
  });
  const shoes = new Map();
  for (const r of records(shoeRows)) {
    const brand = brandName(r.brand);
    const m = r.model.match(SIZE);
    const model = m ? r.model.slice(0, m.index).trim() : r.model;
    const size = m ? m[1] + (m[2] ? FRAC[m[2]] : '') : '';
    const key = `${brand.toLowerCase()}|${model.toLowerCase()}`;
    if (!shoes.has(key)) {
      shoes.set(key, {
        brand, model, slug: slugify(`${brand} ${model}`),
        gender: /-femme-/.test(r.url) || /\b(W|WOMEN|FEMME)\b/i.test(model) ? 'Femme' : /-homme-/.test(r.url) ? 'Homme' : '',
        ...prices(r.initial, r.reduced), sizes: [],
      });
    }
    shoes.get(key).sizes.push({ size, qty: r.qty });
    if (r.photo && !shoes.get(key).photo) shoes.get(key).photo = r.photo;
  }
  const shoeList = [...shoes.values()].map((s) => {
    s.sizes.sort((a, b) => sizeValue(a.size) - sizeValue(b.size));
    return { ...s, qty: s.sizes.reduce((n, x) => n + x.qty, 0) };
  });
  return { updated: new Date().toISOString().slice(0, 10), rackets, shoes: shoeList };
}

/** Télécharge et met en forme l'inventaire depuis le Google Sheet. */
export async function fetchShop(test, id = SHEET_ID) {
  // Ligne 1 = bandeau « Publier sur le site », en-têtes en ligne 2 ; sinon (ancien format) en-têtes en ligne 1.
  const get = async (tab) => {
    for (const range of ['A2:Z', '']) {
      const res = await fetch(sheetCsvUrl(tab, id, range), { headers: { accept: 'text/csv' }, redirect: 'follow' });
      const type = res.headers.get('content-type') || '';
      if (!res.ok || !type.includes('csv')) throw new Error(`onglet « ${tab} » illisible (HTTP ${res.status}). Le tableau est-il partagé « Toute personne disposant du lien » ?`);
      const rows = parseCsv(await res.text());
      if (hasHeader(rows)) return rows;
    }
    throw new Error(`onglet « ${tab} » : en-têtes Marque / Désignation introuvables (ligne 1 ou 2)`);
  };
  const [r, s] = await Promise.all([get(TABS.rackets), get(TABS.shoes)]);
  const shop = buildShop(r, s, test);
  if (!shop.rackets.length && !shop.shoes.length) throw new Error('inventaire vide');
  return shop;
}
