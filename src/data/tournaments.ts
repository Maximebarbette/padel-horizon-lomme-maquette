/**
 * Calendrier des tournois, mois par mois (repris des affiches du club).
 * Pour ajouter un mois : copier un bloc { year, month, events } et remplir les dates.
 * Le site affiche automatiquement le mois en cours en premier.
 *
 * `level` : LOISIR, P25, P50, P100, P250, P500 ou JEUNES.
 * `pink`  : tableau affiché en rose sur l'affiche = tableau dames ou mixte (d'après Padel Kompet).
 * Le lien vers chaque tournoi est trouvé automatiquement (src/data/tournois-liens.ts).
 * `note`  : précision facultative (ex. « Double tableau »).
 * `dayTags` : animation sur toute la journée (ex. soirée « PISTA »).
 */

export type Level = 'LOISIR' | 'P25' | 'P50' | 'P100' | 'P250' | 'P500' | 'JEUNES';
export interface TournamentEvent { day: number; level: Level; time: string; note?: string; pink?: boolean }
export interface TournamentMonth { year: number; month: number; events: TournamentEvent[]; dayTags?: Record<number, string> }

export const levels: Record<Level, { label: string; color: string; text: string }> = {
  LOISIR: { label: 'Loisir', color: '#f28c28', text: '#ffffff' },
  P25: { label: 'P25', color: '#e0a500', text: '#ffffff' }, // jaune un peu plus soutenu pour que le texte blanc reste lisible
  P50: { label: 'P50', color: '#2aa7e0', text: '#ffffff' },
  P100: { label: 'P100', color: '#c90c0f', text: '#ffffff' },
  P250: { label: 'P250', color: '#2ea44f', text: '#ffffff' },
  P500: { label: 'P500', color: '#6f2c91', text: '#ffffff' },
  JEUNES: { label: 'Padel Jeunes IDF', color: '#ffffff', text: '#003761' },
};
export const pinkColor = '#e0218a';
export const dayTagColor = '#7b3fe4';

export const months: TournamentMonth[] = [
  {
    year: 2026,
    month: 11,
    dayTags: { 6: 'PISTA', 13: 'PISTA' },
    events: [
      { day: 3, level: 'P250', time: '8h30' },
      { day: 5, level: 'P100', time: '8h30' },
      { day: 6, level: 'LOISIR', time: '17h00' },
      { day: 6, level: 'P50', time: '17h00' },
      { day: 6, level: 'P100', time: '17h00' },
      { day: 7, level: 'P25', time: '18h00' },
      { day: 7, level: 'P250', time: '18h00' },
      { day: 10, level: 'P250', time: '8h30' },
      { day: 12, level: 'P100', time: '8h30' },
      { day: 13, level: 'P100', time: '17h00' },
      { day: 13, level: 'P250', time: '17h00' },
      { day: 14, level: 'P500', time: '12h00' },
      { day: 14, level: 'P500', time: '12h00', pink: true },
      { day: 14, level: 'P50', time: '18h00' },
      { day: 17, level: 'P250', time: '8h30' },
      { day: 19, level: 'P100', time: '8h30' },
      { day: 20, level: 'P50', time: '17h00' },
      { day: 20, level: 'P250', time: '17h00', pink: true },
      { day: 21, level: 'JEUNES', time: '12h00' },
      { day: 21, level: 'P100', time: '18h00', pink: true },
      { day: 24, level: 'P500', time: '8h30' },
      { day: 26, level: 'P100', time: '8h30' },
      { day: 27, level: 'P50', time: '17h00' },
      { day: 27, level: 'P250', time: '17h00' },
      { day: 28, level: 'P25', time: '18h00' },
      { day: 28, level: 'P100', time: '18h00', pink: true },
    ],
  },
  {
    year: 2026,
    month: 12,
    events: [
      { day: 1, level: 'P250', time: '8h30' },
      { day: 3, level: 'P100', time: '8h30' },
      { day: 4, level: 'P50', time: '17h00' },
      { day: 4, level: 'P250', time: '17h00', pink: true },
      { day: 5, level: 'JEUNES', time: '12h00' },
      { day: 5, level: 'P100', time: '18h00', note: 'Double tableau' },
      { day: 8, level: 'P250', time: '8h30' },
      { day: 10, level: 'P100', time: '8h30' },
      { day: 11, level: 'P25', time: '17h00' },
      { day: 11, level: 'P250', time: '17h00' },
      { day: 12, level: 'P500', time: '12h00' },
      { day: 12, level: 'P50', time: '18h00', note: 'Double tableau' },
      { day: 15, level: 'P250', time: '8h30' },
      { day: 17, level: 'P100', time: '8h30' },
      { day: 18, level: 'P100', time: '17h00' },
      { day: 19, level: 'P250', time: '18h00' },
      { day: 19, level: 'P100', time: '18h00', pink: true },
      { day: 22, level: 'P500', time: '8h30' },
      { day: 24, level: 'P100', time: '8h30' },
      { day: 26, level: 'P50', time: '18h00' },
      { day: 26, level: 'P250', time: '18h00' },
      { day: 29, level: 'P250', time: '8h30' },
      { day: 31, level: 'P100', time: '8h30' },
    ],
  },
];
