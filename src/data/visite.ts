/**
 * Visite 3D du club : les étapes, dans l'ordre du parcours en arrivant au club
 * (devanture → on monte : bar d'accueil, Rest'Horizon, pro shop → on redescend de l'autre côté :
 * terrains de padel, puis badminton, un peu caché).
 *
 * AUJOURD'HUI : aperçu avec les photos classiques du club (`photo`). Les repères sont placés
 * en pourcentage de la photo (x = gauche → droite, y = haut → bas).
 *
 * AVEC LA CAMÉRA 360° : pour chaque étape,
 *   1. exporter la photo 360° en équirectangulaire (format 2:1, idéalement 6000 × 3000 ; 4096 × 2048 suffit sur mobile) ;
 *   2. la déposer dans public/visite/ (ex. public/visite/padel.jpg) et renseigner `pano: '/visite/padel.jpg'` ;
 *   3. placer les flèches et les infos dans la photo 360° : ouvrir /visite-virtuelle/?reperes, cliquer
 *      à l'endroit voulu, puis recopier les valeurs `yaw` et `pitch` affichées (même chose pour x / y en aperçu).
 * Une étape sans `pano` reste en mode aperçu : on peut passer au 360° étape par étape.
 */
import type { ImageMetadata } from 'astro';
import { club } from './club';
import facade from '../assets/photos/facade.jpg';
import bar from '../assets/photos/bar.jpg';
import restaurant from '../assets/photos/restaurant.jpg';
import proshop from '../assets/photos/proshop.jpg';
import padel from '../assets/photos/padel-terrains.jpg';
import badminton from '../assets/photos/badminton.jpg';

/**
 * Position d'un repère.
 * x / y : en % de la photo d'aperçu. yaw / pitch : en degrés dans la photo 360° (gauche/droite, haut/bas).
 */
type Spot = { x: number; y: number; yaw?: number; pitch?: number };

export type Stop = {
  id: string;
  /** Libellé court de la barre d'étapes. */
  step: string;
  title: string;
  text: string;
  photo: ImageMetadata;
  /** Photo 360° équirectangulaire dans public/ (ex. '/visite/padel.jpg'). Vide = aperçu avec `photo`. */
  pano?: string;
  /** Photo 360° : direction de vue à l'arrivée sur l'étape. */
  start?: { yaw: number; pitch: number };
  /** Flèche vers l'étape suivante. */
  next?: Spot;
  /** Points d'information dans la photo. */
  infos: (Spot & { text: string })[];
  links: { label: string; href: string; external?: boolean }[];
};

export const stops: Stop[] = [
  {
    id: 'accueil', step: 'Devanture', title: 'Bienvenue à Padel Horizon',
    text: 'Au 3 bis, rue de Paris à Sucy-en-Brie, à quelques minutes du RER A. Passez la porte et montez à l’étage : le bar d’accueil vous attend.',
    photo: facade,
    next: { x: 42, y: 74 },
    infos: [{ x: 72, y: 48, text: 'RER A Sucy-Bonneuil, sortie 2 « Portes de Sucy » ; bus 104, 308 et 393.' }],
    links: [{ label: 'Nous trouver', href: '/nous-trouver/' }],
  },
  {
    id: 'bar', step: 'Bar d’accueil', title: 'Le bar d’accueil',
    text: 'En haut des escaliers, l’équipe vous accueille au bar : on y récupère son terrain, une raquette en location, une boisson avant ou après le match.',
    photo: bar,
    next: { x: 24, y: 64 },
    infos: [{ x: 44, y: 52, text: `Location de raquettes : ${club.rental.padelRacket} € en padel, ${club.rental.badmintonRacket} € en badminton.` }],
    links: [{ label: 'Réserver un terrain', href: club.links.booking, external: true }],
  },
  {
    id: 'restaurant', step: 'Rest’Horizon', title: 'Rest’Horizon, le coin restaurant',
    text: `À côté du bar, le restaurant du club. ${club.restaurant.hours}.`,
    photo: restaurant,
    next: { x: 76, y: 60 },
    infos: [
      { x: 18, y: 44, text: 'Vue sur les terrains depuis les baies vitrées.' },
      { x: 52, y: 70, text: 'Une cuisine maison, servie le midi en semaine.' },
    ],
    links: [
      { label: 'La carte', href: club.links.menu, external: true },
      { label: 'Rest’Horizon', href: '/resthorizon/' },
    ],
  },
  {
    id: 'proshop', step: 'Pro shop', title: 'Le pro shop',
    text: 'Raquettes, chaussures, textile et accessoires aux prix du club, avec les conseils de la Team PH.',
    photo: proshop,
    next: { x: 52, y: 72 },
    infos: [{ x: 40, y: 24, text: `Plus de ${club.proshopBrands.length} marques de raquettes de padel.` }],
    links: club.proshop.actif ? [{ label: 'Voir le catalogue', href: '/proshop/#catalogue' }] : [],
  },
  {
    id: 'padel', step: 'Padel', title: `${club.facilities.padel} terrains de padel`,
    text: `Redescendez de l’autre côté : les terrains panoramiques de dernière génération, ${club.facilities.ceiling} sous plafond, éclairage LED et ${club.facilities.climate} climatisations réversibles.`,
    photo: padel,
    next: { x: 62, y: 46 },
    infos: [
      { x: 33, y: 14, text: `${club.facilities.ceiling} sous plafond et nouvel éclairage LED pour jouer dans les meilleures conditions.` },
      { x: 30, y: 74, text: `Des moquettes World Padel Tour sur les ${club.facilities.padel} terrains.` },
    ],
    links: [
      { label: 'Réserver un terrain', href: club.links.booking, external: true },
      { label: 'Les tarifs', href: '/les-tarifs-padel/' },
    ],
  },
  {
    id: 'badminton', step: 'Badminton', title: `${club.facilities.badminton} terrains de badminton`,
    text: 'Un peu à l’écart des terrains de padel, l’espace badminton, sur revêtement Taraflex : pour jouer entre amis ou progresser au calme.',
    photo: badminton,
    infos: [{ x: 40, y: 74, text: 'Revêtement Taraflex, le sol des compétitions.' }],
    links: [
      { label: 'Le badminton', href: '/badminton/' },
      { label: 'Réserver', href: club.links.booking, external: true },
    ],
  },
];

/** true tant qu'au moins une étape n'a pas encore sa photo 360°. */
export const isPreview = stops.some((s) => !s.pano);
