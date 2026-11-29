/**
 * Interrupteur de la visite 3D (repris dans `club.visite.actif`, src/data/club.ts).
 *
 * false : la visite 3D est masquée. Pas d'onglet « Visite 3D » dans le menu, pas de page /visite-virtuelle/,
 *         pas d'encart « Visitez le club » (accueil de Sucy, Les installations), pas de bouton « Visite 3D du club »
 *         (section éclairage LED) ni d'actualité « Visitez le club ».
 *         Le code et les photos restent en place : repasser à true suffit pour tout remettre.
 * true  : la visite 3D est affichée.
 *
 * Fichier .mjs (et non dans club.ts) pour être lu aussi par astro.config.mjs.
 */
export const VISITE_ACTIVE = false;
