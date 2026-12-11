/**
 * Actualités du club (page /actualites/), de la plus récente à la plus ancienne.
 * Pour ajouter une actualité : copier un bloc en haut de la liste.
 * `until` (facultatif) : l'actualité disparaît après cette date (offre limitée).
 */
import type { ImageMetadata } from 'astro';
import { club, euro } from './club';
import led from '../assets/photos/terrains-vue-haut.jpg';
import padel from '../assets/photos/padel-vitres.jpg';
import proshop from '../assets/photos/proshop-raquettes.jpg';
import coach from '../assets/coaches/fabrice-ortiz.jpg';
import tournoi from '../assets/tournois/tournoi-smash.jpg';
import visite from '../assets/photos/padel-terrains.jpg';
import md from '../assets/photos/padel-joueurs.jpg';

export type News = {
  tag: string;
  title: string;
  text: string;
  image: ImageMetadata;
  /** `external` : lien vers un autre site, ouvert dans un nouvel onglet. */
  link: { label: string; href: string; external?: boolean };
  /** Date de fin d'affichage (AAAA-MM-JJ). */
  until?: string;
};

const p = club.promo;
const [m1, m2] = p.offers;
const abo = club.formulas.filter((f) => f.kind === 'Abonnement');
const [aboYear, aboQuarter] = abo;

export const news: News[] = [
  {
    tag: 'Offre de Noël',
    title: `${p.title} : jusqu’à ${euro(m2.perSession)} la session de padel`,
    text: `${m1.sessions} sessions à ${euro(m1.price)} ou ${m2.sessions} sessions à ${euro(m2.price)}, crédits valables ${p.validity}. Offre valable jusqu’au 31 décembre, commande uniquement par e-mail.`,
    image: padel,
    link: { label: 'Voir le Pack Noël', href: '/les-tarifs-padel/' },
    until: p.to,
  },
  {
    tag: 'Nouveauté',
    title: 'Nouveaux éclairages LED au-dessus des terrains',
    text: `De nouvelles réglettes LED suspendues sous la charpente, à ${club.facilities.ceiling} de hauteur : une lumière plus homogène sur les ${club.facilities.padel} terrains de padel.`,
    image: led,
    link: { label: 'Les installations', href: '/les-installations/' },
  },
  {
    tag: 'Tarifs',
    title: 'Abonnement heures creuses : 1 an ou 3 mois',
    text: `Accès illimité aux ${club.facilities.padel} terrains de padel du lundi au vendredi, de 9h à 17h (hors jours fériés) : ${euro(aboYear.price)} l’année ou ${euro(aboQuarter.price)} les 3 mois.`,
    image: md,
    link: { label: 'Les tarifs padel', href: '/les-tarifs-padel/' },
  },
  {
    tag: 'Pro shop',
    title: 'Le pro shop en ligne : ici, c’est moins cher qu’ailleurs',
    text: 'Raquettes et chaussures aux prix du club, avec le stock du magasin en direct. Ajoutez vos articles au panier et récupérez-les au club.',
    image: proshop,
    link: { label: 'Voir le catalogue', href: '/proshop/#catalogue' },
  },
  {
    tag: 'Cours',
    title: `Cours particuliers : les tarifs depuis le ${club.lessons.privateSince}`,
    text: `${euro(club.lessons.private[0].price)} en semaine (9h – 19h), ${euro(club.lessons.private[1].price)} le week-end, ${euro(club.lessons.privateLoyalty.price)} les 10 cours en heures creuses. Cinq coachs, dont ${club.director.first} ${club.director.last}, directeur sportif.`,
    image: coach,
    link: { label: 'Nos coachs', href: '/cours-particuliers/' },
  },
  {
    tag: 'Tournois',
    title: 'Le calendrier des tournois, mois par mois',
    text: 'Du P25 au P500, en semaine comme le week-end : chaque tournoi du calendrier mène directement à son inscription sur Padel Kompet.',
    image: tournoi,
    link: { label: 'Voir le calendrier', href: '/inscription-tournois-padel/' },
  },
  {
    tag: 'Visite 3D',
    title: 'Visitez le club depuis votre canapé',
    text: 'De la devanture aux terrains, en passant par le bar, Rest’Horizon et le pro shop : faites le tour du club en 6 étapes.',
    image: visite,
    link: { label: 'Démarrer la visite', href: '/visite-virtuelle/' },
  },
].filter((n) => (club.proshop.actif || n.tag !== 'Pro shop') && (club.visite.actif || n.tag !== 'Visite 3D')); // actualités masquées avec leur rubrique
