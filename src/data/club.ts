/**
 * Source unique des informations du club, reprises du site actuel padel-horizon.com
 * (relevé du 23/11/2026). Pour changer un tarif, un horaire ou un lien : c'est ICI.
 *
 * ⚠️ Les lignes marquées `// À VALIDER` présentent une incohérence sur le site actuel.
 */

import { PROSHOP_ACTIF } from './proshop-reglage.mjs';
import { VISITE_ACTIVE } from './visite-reglage.mjs';

export const club = {
  name: 'Padel Horizon',
  baseline: 'Votre centre multiraquettes en Île-de-France',
  sports: 'Padel · Badminton',
  description:
    "Padel Horizon, centre multiraquettes à Sucy-en-Brie (94) : 12 terrains de padel panoramiques, 4 terrains de badminton, école de padel, tournois, club house et Rest'Horizon. Ouvert tous les jours dès 9h, jusqu’à 23h (1h le samedi).",

  address: { street: '3 bis, rue de Paris', postalCode: '94370', city: 'Sucy-en-Brie', country: 'FR' },
  phone: '07 64 02 79 91',
  phoneIntl: '+33764027991',
  email: 'information@padel-horizon.com',
  licenceEmail: 'licenceph@padel-horizon.com',

  announcement:
    'Hello la team PH ! Pour renouveler votre licence padel ou multiraquettes, écrivez à licenceph@padel-horizon.com',

  hours: {
    summary: 'Tous les jours dès 9h · samedi jusqu’à 1h',
    rows: [
      { label: 'Lundi au vendredi', value: '9h – 23h' },
      { label: 'Samedi', value: '9h – 1h' },
      { label: 'Dimanche', value: '9h – 23h' },
      { label: 'Jours fériés', value: '9h – 23h' },
      { label: '25 décembre', value: 'Fermé' },
      { label: '1er janvier', value: '12h – 23h' },
    ],
  },

  access: [
    { mode: 'RER A', detail: 'Arrêt Sucy-Bonneuil, sortie 2 « Portes de Sucy »' },
    { mode: 'Bus', detail: 'Sucy-Bonneuil RER : lignes 104, 308 et 393' },
  ],

  /** Application mobile (identifiants repris des liens du site actuel). */
  app: {
    iosId: '1504081996',
    androidPackage: 'com.trenicom.lautreusine', // vérifié : appli « Padel Horizon » (Doinsport), même identifiant sur iOS
    /**
     * Lien d'ouverture de l'appli (Branch, géré par Doinsport). Sur iPhone, il ouvre l'appli si elle est installée
     * (sinon l'App Store) ; sur Android, l'appli est ouverte par son identifiant (sinon Google Play).
     */
    openLink: 'https://padelhorizon-link.doinsport.club/',
    /**
     * Liens profonds vers un écran précis de l'appli (à fournir par Doinsport).
     * Vides : sur mobile, le bouton ouvre la fiche de l'appli (« Ouvrir » si installée, « Installer » sinon).
     * Renseignés (ex. 'https://padelhorizon.doinsport.club/...' ou 'padelhorizon://...') : l'appli s'ouvre directement au bon endroit.
     */
    deepLinks: { court: '', lesson: '', upDown: '', tournament: '' },
  },

  links: {
    // Réservations dans l'application Doinsport (version web sur ordinateur ; connexion demandée au moment de réserver).
    booking: 'https://padelhorizon.doinsport.club/choices-activities?categoryBookId=d1f27529-76d7-4f3c-958a-825ee6aee063&clubId=efd176fa-cf39-4f7f-bf2d-5c7d9412148a&from=sport',
    appStore: 'https://apps.apple.com/fr/app/padel-horizon/id1504081996', // confirmé
    playStore: 'https://play.google.com/store/apps/details?id=com.trenicom.lautreusine&hl=fr',
    tournaments: '/inscription-tournois-padel/', // page Tournois du site (calendrier)
    tournamentSignup: 'https://app.padelkompet.com/clubs/606', // inscriptions aux tournois (Padel Kompet)
    upDown: 'https://padelhorizon.doinsport.club/select-booking?name=Padel%20Horizon&from=cat-events&categoryId=5012cbb8-28e7-4fea-abc4-fb8ffa6de5ea&guid=efd176fa-cf39-4f7f-bf2d-5c7d9412148a',
    privateLessons: 'https://padelhorizon.doinsport.club/select-booking?name=Padel%20Horizon&from=cat-courses&categoryId=9131ad60-701f-4f89-9f7f-b2fa6c1ff829&guid=efd176fa-cf39-4f7f-bf2d-5c7d9412148a',
    menu: 'https://padel-horizon.com/menu-resthorizon.pdf',
    cgv: '/conditions-generales-de-ventes/',
    lomme: 'https://padel-horizon.com/accueil2/',
    facebook: 'https://www.facebook.com/padelhorizon',
    instagram: 'https://www.instagram.com/padel_horizon_sucy/',
    linkedin: 'https://www.linkedin.com/company/padel-horizon/',
    maps: 'https://www.google.com/maps/search/?api=1&query=Padel+Horizon+3+bis+rue+de+Paris+94370+Sucy-en-Brie',
    waze: 'https://waze.com/ul?q=3%20bis%20rue%20de%20Paris%2094370%20Sucy-en-Brie',
  },

  facilities: {
    padel: 12,
    badminton: 4,
    ceiling: '10 m',
    climate: 6, // climatisations réversibles (chauffage / climatisation)
    carpets: 'moquettes World Padel Tour', // sur les 12 terrains de padel
    clubHouse: '150 m²',
    seminar: '70 m²',
  },

  /** Tarifs identiques padel et badminton (1 session = 1 h de jeu par personne). */
  sessions: {
    offPeak: { label: 'Heures creuses', when: 'Lundi au vendredi · 9h – 17h', online: 8, onSite: 9 },
    peak: { label: 'Heures pleines', when: 'Lundi au dimanche · 17h – 23h, week-end et jours fériés', online: 11, onSite: 12 },
    cancel: 'Annulation possible jusqu’à 48 h avant la réservation',
  },
  formulas: [
    { kind: 'Carte', name: '20 sessions heures creuses', price: 140, unit: '7 € / session' },
    { kind: 'Carte', name: '20 sessions heures pleines', price: 200, unit: '10 € / session' },
    { kind: 'Carte', name: '40 sessions heures pleines', price: 360, unit: '9 € / session', highlight: true },
    { kind: 'Carte', name: 'Carte Saint-Maur', price: 90, unit: '9 € / session', notes: ['Sur présentation d’une licence ou d’un justificatif de domicile'] },
    // Abonnements heures creuses (affiche du club) : padel uniquement.
    { kind: 'Abonnement', name: 'Heures creuses · 1 an', price: 500, unit: 'par an', sports: ['padel'],
      notes: ['Accès illimité aux 12 terrains de padel', 'Du lundi au vendredi, 9h – 17h (hors jours fériés)'] },
    { kind: 'Abonnement', name: 'Heures creuses · 3 mois', price: 160, unit: 'pour 3 mois', sports: ['padel'],
      notes: ['Accès illimité aux 12 terrains de padel', 'Du lundi au vendredi, 9h – 17h (hors jours fériés)'] },
  ],
  rental: { padelRacket: 5, badmintonRacket: 3 },

  /** Offre du moment (affiche du club) : affichée automatiquement entre `from` et `to`. */
  promo: {
    title: 'Pack Noël',
    sport: 'padel',
    from: '2026-11-01',
    to: '2026-12-31',
    offers: [
      { sessions: 50, price: 425, perSession: 8.5 },
      { sessions: 100, price: 800, perSession: 8 },
    ],
    validity: '18 mois',
    notes: ['Possibilité de diviser les cartes', '1 seule carte possible par personne'],
    email: 'edwin@padel-horizon.com',
  },

  coach: { name: 'Fabrice Ortiz', nickname: 'El Mago' },
  /** Directeur sportif : cours individuels (affiche du club). */
  director: {
    slug: 'fabrice-ortiz', first: 'Fabrice', last: 'Ortiz', nickname: 'El Mago', role: 'Directeur sportif', phone: '06 30 24 01 99',
    prices: { weekday: 75, weekdayWhen: 'Du lundi au vendredi · 9h – 19h', loyalty: 675, loyaltyLabel: '10 cours en heures creuses' },
  },
  lessons: {
    adults: { duration: '1h30', sessions: 30, group: '4 personnes', price: 1020 },
    youth: { durations: '1h ou 1h30', days: 'mercredi ou samedi', sessions: 30, group: '4 à 6 enfants', from: 360, to: 600 },
    /** Tarifs des cours particuliers en vigueur à partir du 1er novembre 2026 (affiche du club). */
    private: [
      { label: 'Du lundi au vendredi', when: '9h – 19h', price: 65 },
      { label: 'Week-end', when: 'Samedi et dimanche', price: 80 },
    ],
    privateLoyalty: { label: '10 cours en heures creuses', price: 585 },
    privateSince: '1er novembre 2026',
  },

  /** Coachs des cours particuliers (affiche du club). */
  coaches: [
    { slug: 'victor-lostis', first: 'Victor', last: 'Lostis', phone: '06 72 61 57 79' },
    { slug: 'gabriel-oliveira', first: 'Gabriel', last: 'Oliveira', phone: '06 08 66 24 61' },
    { slug: 'laurent-michel', first: 'Laurent', last: 'Michel', phone: '06 35 28 01 66' },
    { slug: 'jules-brignone', first: 'Jules', last: 'Brignone', phone: '06 52 58 58 00' },
  ],
  upDown: [
    { opens: 'Mercredi à 11h', slot: 'Samedi · 9h – 12h' },
    { opens: 'Vendredi à 11h', slot: 'Dimanche · 20h – 23h' },
  ],

  restaurant: { name: "Rest'Horizon", hours: 'Service de 11h30 à 14h30, du lundi au vendredi' },
  /**
   * Pro shop : location d'essai déduite de l'achat, alignement sur le prix internet français.
   * `paiementEnLigne` : false = bouton « Réserver » qui ouvre un e-mail pré-rempli, paiement au club (pas de panier) ;
   * true = panier et paiement en ligne (Stripe, voir docs/paiement-en-ligne.md).
   * `actif` : affiche ou masque tout le pro shop en ligne. Se change dans src/data/proshop-reglage.mjs.
   */
  proshop: { actif: PROSHOP_ACTIF as boolean, testRental: 15, paiementEnLigne: false as boolean },
  /** Visite 3D : affichée ou masquée. Se change dans src/data/visite-reglage.mjs. */
  visite: { actif: VISITE_ACTIVE as boolean },
  proshopBrands: ['Adidas', 'Babolat', 'Bullpadel', 'Head', 'Nox', 'Oxdog', 'Pallap', 'Siux', 'Tecnifibre', 'Wilson'],

  legal: {
    company: 'MARAGA',
    seat: '3 rue de Paris, 94370 Sucy-en-Brie',
    rcs: 'RCS Créteil',
    siren: '804 483 808',
    vat: 'FR62804483808',
  },
} as const;

/** Menu principal : mêmes rubriques et mêmes adresses que le site actuel. */
export const nav = [
  { label: 'Actualités', href: '/actualites/' },
  {
    label: 'Le club',
    children: [
      { label: 'Les installations', href: '/les-installations/' },
      { label: 'Le club house', href: '/le-club-house/' },
      { label: 'Événementiel', href: '/evenementiel/' },
      { label: 'Entreprises', href: '/entreprises/' },
      { label: 'La salle de séminaire', href: '/la-salle-de-seminaire/' },
    ],
  },
  {
    label: 'Padel',
    children: [
      { label: 'Le padel', href: '/padel/' },
      { label: 'Les tarifs padel', href: '/les-tarifs-padel/' },
      { label: "L'école de padel", href: '/les-cours-de-padel/' },
      { label: 'Tournois', href: '/inscription-tournois-padel/' },
      { label: 'Montantes Descendantes', href: '/montees-descentes/' },
      { label: 'Cours particuliers', href: '/cours-particuliers/' },
    ],
  },
  // Rubrique masquée tant que le pro shop en ligne est coupé (src/data/proshop-reglage.mjs).
  ...(PROSHOP_ACTIF ? [{
    label: 'Pro shop',
    children: [
      { label: 'Le pro shop', href: '/proshop/' },
      { label: 'Raquettes', href: '/proshop/#raquettes' },
      { label: 'Chaussures', href: '/proshop/#chaussures' },
    ],
  }] : []),
  {
    label: 'Badminton',
    children: [
      { label: 'Le badminton', href: '/badminton/' },
      { label: 'Tarifs badminton', href: '/les-tarifs-badminton/' },
    ],
  },
  // Onglet masqué tant que la visite 3D est coupée (src/data/visite-reglage.mjs).
  ...(VISITE_ACTIVE ? [{ label: 'Visite 3D', href: '/visite-virtuelle/' }] : []),
  { label: "Rest'Horizon", href: '/resthorizon/' },
  { label: 'Nous trouver', href: '/nous-trouver/' },
] as const;

export const euro = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);

export const fullAddress = `${club.address.street}, ${club.address.postalCode} ${club.address.city}`;
