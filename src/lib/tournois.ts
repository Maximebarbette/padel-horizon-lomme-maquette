/**
 * Relie les tournois des affiches du club (src/data/tournaments.ts) aux tournois publiés
 * sur Padel Kompet. Utilisé à la construction du site ET dans le navigateur, avec la liste
 * à jour renvoyée par /api/tournois/ : les nouveaux tournois sont reliés sans redéploiement.
 */
export type PK = { id: number; date: string; time: string | null; type: string; category: string; age: string; name: string };
export type PosterEvent = { day: number; level: string; time: string; note?: string; pink?: boolean };
export type Levels = Record<string, { label: string; color: string; text: string }>;

export const CLUB_URL = 'https://app.padelkompet.com/clubs/606';
export const tournamentUrl = (id: number) => `https://app.padelkompet.com/tournaments/${id}`;

/** « 8h30 » → « 08:30 » */
const hhmm = (t: string) => {
  const m = t.match(/(\d{1,2})h(\d{2})?/);
  return m ? `${m[1].padStart(2, '0')}:${m[2] ?? '00'}` : '';
};

/**
 * Pour un jour donné : liste des tournois Padel Kompet de chaque tournoi de l'affiche.
 * - P25…P500 : tableau senior du même niveau (rose = dames ou mixte), à la même heure si elle est connue ;
 *   « Double tableau » : les deux tableaux de ce niveau (ex. P100 seniors + P100 15/16 ans).
 * - Jeunes : tous les tableaux jeunes du jour (U10/U12, U14…).
 * - Loisir : pas de tournoi Padel Kompet.
 */
export function matchDay(date: string, events: PosterEvent[], list: PK[]): PK[][] {
  const pool = list.filter((t) => t.date === date);
  const used = new Set<number>();
  const out: PK[][] = events.map(() => []);
  const order = events.map((_, i) => i).sort((a, b) => Number(events[a].level === 'JEUNES') - Number(events[b].level === 'JEUNES'));
  for (const i of order) {
    const e = events[i];
    const free = pool.filter((t) => !used.has(t.id));
    let found: PK[] = [];
    if (e.level === 'JEUNES') {
      found = free.filter((t) => t.age !== 'Senior');
    } else if (e.level !== 'LOISIR') {
      const seniors = free.filter((t) => t.type === e.level && t.age === 'Senior');
      const byCat = seniors.filter((t) => (e.pink ? t.category !== 'Homme' : t.category === 'Homme'));
      let cands = byCat.length ? byCat : seniors;
      const at = hhmm(e.time);
      const sameTime = cands.filter((t) => t.time === at);
      if (sameTime.length) cands = [...sameTime, ...cands.filter((t) => !sameTime.includes(t))];
      if (/double/i.test(e.note ?? '')) {
        // Double tableau : le tableau senior + l'autre tableau du même niveau (ex. P100 15/16 ans).
        const others = free.filter((t) => t.type === e.level && !cands.includes(t));
        found = [...cands, ...others].slice(0, 2);
      } else found = cands.slice(0, 1);
    }
    found.forEach((t) => used.add(t.id));
    out[i] = found;
  }
  return out;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const CAT: Record<string, string> = { Femme: 'Dames', Mixte: 'Mixte' };
const youth = (t: PK) => t.name.match(/U\d+(?:\/U\d+)?/)?.[0] ?? t.age;

/** Pastilles cliquables d'un jour (même rendu côté serveur et navigateur). */
export function chipsHtml(events: PosterEvent[], matches: PK[][], levels: Levels, pinkColor: string, mode: 'grid' | 'agenda'): string {
  const sep = mode === 'agenda' ? ' · ' : '';
  return events.flatMap((e, i) => {
    const lv = levels[e.level];
    const style = `--c:${e.pink ? pinkColor : lv.color};--t:${e.pink ? '#ffffff' : lv.text}`;
    const label = e.level === 'JEUNES' ? 'Jeunes' : lv.label;
    const note = e.note && !(matches[i].length > 1 && /double/i.test(e.note)) ? e.note : '';
    const chip = (url: string, sub: string, title: string) =>
      `<a class="ev" style="${style}" href="${url}" target="_blank" rel="noopener" title="${esc(title)}"><b>${esc(label)}</b> ${esc(e.time)}` +
      `${sub ? `<small>${sep}${esc(sub)}</small>` : ''}${note ? `<small>${sep}${esc(note)}</small>` : ''}</a>`;
    if (!matches[i].length) {
      return [chip(CLUB_URL, '', `${label} à ${e.time} : ${e.level === 'LOISIR' ? 'voir les tournois du club sur Padel Kompet' : 'pas encore publié, voir les tournois du club sur Padel Kompet'}`)];
    }
    return matches[i].map((t) => {
      const sub = e.level === 'JEUNES' ? youth(t)
        : matches[i].length > 1 ? (t.age === 'Senior' ? CAT[t.category] ?? 'Seniors' : t.age)
        : CAT[t.category] ?? '';
      return chip(tournamentUrl(t.id), sub, `${t.name} : inscription sur Padel Kompet`);
    });
  }).join('');
}

/** Nombre de tournois affichés pour le mois (pastilles). */
export const countChips = (matches: PK[][]) => matches.reduce((n, m) => n + Math.max(1, m.length), 0);
