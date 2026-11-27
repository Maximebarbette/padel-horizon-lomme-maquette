/**
 * Récupère la liste des tournois de Padel Horizon sur Padel Kompet (club 606)
 * et l'enregistre dans src/data/padelkompet.json. Le calendrier du site s'en sert
 * pour relier chaque tournoi à sa page d'inscription (app.padelkompet.com/tournaments/<id>).
 *
 *   npm run tournois        (lancé aussi automatiquement avant chaque build)
 *
 * En cas d'erreur réseau, le fichier existant est conservé : le build continue.
 */
import { writeFile } from 'node:fs/promises';

const CLUB = 606;
const OUT = new URL('../src/data/padelkompet.json', import.meta.url);
const API = 'https://api.padelkompet.com/api/tournaments';

try {
  const all = [];
  let url = `${API}?club=${CLUB}&page=1&page_size=50`;
  for (let i = 0; url && i < 20; i++) {
    const res = await fetch(url, { headers: { accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    all.push(...data.results);
    url = data.next;
  }
  const list = all
    .map((t) => ({
      id: t.id,
      date: t.date,
      time: t.time ? t.time.slice(0, 5) : null,
      type: t.type_name,
      category: t.category,
      age: t.age_category_name ?? t.age_category,
      name: t.custom_name || t.tournament_name,
    }))
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? '').localeCompare(b.time ?? '') || a.id - b.id);
  await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), tournaments: list }, null, 1) + '\n');
  console.log(`Padel Kompet : ${list.length} tournois enregistrés.`);
} catch (e) {
  console.warn(`Padel Kompet indisponible (${e.message}) : on garde la liste existante.`);
}
