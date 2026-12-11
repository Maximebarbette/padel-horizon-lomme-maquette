/**
 * Avant chaque build : recopie l'inventaire du Google Sheet du pro shop dans src/data/proshop.json
 * (prix, stock, nouveaux articles). En cas d'erreur, le fichier existant est conservé.
 *
 *   npm run proshop
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { fetchShop } from '../src/lib/inventaire.mjs';
import { PROSHOP_ACTIF } from '../src/data/proshop-reglage.mjs';

const OUT = new URL('../src/data/proshop.json', import.meta.url);
if (!PROSHOP_ACTIF) {
  console.log('Pro shop en ligne coupé (src/data/proshop-reglage.mjs) : Google Sheet non lu.');
  process.exit(0);
}
try {
  const test = JSON.parse(await readFile(new URL('../src/data/raquettes-test.json', import.meta.url), 'utf8'));
  const shop = await fetchShop(test);
  await writeFile(OUT, JSON.stringify(shop, null, 1) + '\n');
  console.log(`Pro shop : ${shop.rackets.length} raquettes, ${shop.shoes.length} modèles de chaussures (Google Sheet).`);
  await photos(shop);
} catch (e) {
  console.warn(`Pro shop : Google Sheet indisponible (${e.message}) : on garde l'inventaire existant.`);
}

/**
 * Colonne « photo » du tableau : lien d'une image (Google Drive partagé « toute personne disposant du lien »,
 * ou adresse directe d'une image). Téléchargée dans src/assets/photos-sheet/ (non versionné) ;
 * elle remplace la photo du classeur d'essai pour cet article.
 */
async function photos(shop) {
  const dir = new URL('../src/assets/photos-sheet/', import.meta.url);
  await rm(dir, { recursive: true, force: true });
  const list = [...shop.rackets.map((r) => ['raquettes', r]), ...shop.shoes.map((s) => ['chaussures', s])].filter(([, r]) => r.photo);
  if (!list.length) return;
  let ok = 0;
  for (const [folder, r] of list) {
    try {
      const { buf, ext } = await download(r.photo);
      if (buf.length > 15e6) throw new Error('image trop lourde (15 Mo max)');
      await mkdir(new URL(`${folder}/`, dir), { recursive: true });
      await writeFile(new URL(`${folder}/${r.slug}.${ext}`, dir), await trimMargins(buf, ext));
      ok++;
    } catch (e) {
      console.warn(`Pro shop : photo de « ${r.brand} ${r.model} » ignorée (${e.message}).`);
    }
  }
  console.log(`Pro shop : ${ok}/${list.length} photo(s) du tableau récupérée(s).`);
}

/**
 * Retire les marges unies autour de l'article (photo carrée avec du blanc sur les côtés, etc.) :
 * toutes les photos sont ainsi cadrées au plus près, comme celles du classeur d'essai, et la raquette
 * a la même taille sur chaque carte. Petite marge blanche remise autour. En cas d'échec, photo d'origine.
 */
async function trimMargins(buf, ext) {
  try {
    const { default: sharp } = await import('sharp');
    const trimmed = await sharp(buf).trim({ threshold: 25 }).toBuffer({ resolveWithObject: true });
    const pad = Math.round(Math.max(trimmed.info.width, trimmed.info.height) * 0.015);
    const out = sharp(trimmed.data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' });
    return await (ext === 'png' ? out.png() : ext === 'webp' ? out.webp({ quality: 90 }) : out.jpeg({ quality: 90 })).toBuffer();
  } catch {
    return buf;
  }
}

/**
 * Télécharge une image. Lien Google Drive : plusieurs adresses Google sont essayées, chacune deux fois,
 * car Drive répond parfois « 503 » aux serveurs de construction (GitHub).
 */
async function download(url) {
  const id = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]{20,})/)?.[1];
  const urls = id
    ? [`https://drive.usercontent.google.com/download?id=${id}&export=download`, `https://drive.google.com/thumbnail?id=${id}&sz=w1600`, `https://lh3.googleusercontent.com/d/${id}=w1600`]
    : [url];
  let last = '';
  for (const u of urls) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(u, { redirect: 'follow' });
        const type = (res.headers.get('content-type') || '').split(';')[0];
        const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[type];
        if (res.ok && ext) return { buf: Buffer.from(await res.arrayBuffer()), ext };
        last = res.ok ? `ce n'est pas une image (${type || 'type inconnu'}) : le fichier est-il partagé « toute personne disposant du lien » ?` : `HTTP ${res.status}`;
        if (res.ok || res.status === 404 || res.status === 403) break; // inutile de réessayer cette adresse
      } catch (e) { last = e.message; }
      await new Promise((ok) => setTimeout(ok, 1500));
    }
  }
  throw new Error(last);
}
