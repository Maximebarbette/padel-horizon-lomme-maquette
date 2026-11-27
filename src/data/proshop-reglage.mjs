/**
 * Interrupteur du pro shop en ligne (repris dans `club.proshop.actif`, src/data/club.ts).
 *
 * false : le pro shop en ligne est masqué. Pas de pages /proshop/, /panier/ ni /publier/, pas de lien vers le
 *         catalogue (menu, pied de page, actualités, club house, visite 3D), pas de lecture du Google Sheet au build,
 *         et les fonctions PHP proshop, checkout et publier ne sont pas déposées chez OVH.
 *         Le code reste en place : repasser à true suffit pour tout remettre.
 * true  : le pro shop en ligne est affiché (catalogue, réservation par e-mail ou paiement selon `paiementEnLigne`).
 *
 * Fichier .mjs (et non dans club.ts) pour être lu aussi par astro.config.mjs et scripts/proshop-sheet.mjs.
 */
export const PROSHOP_ACTIF = false;
