# Audit du site actuel & points à valider

Relevé du site **padel-horizon.com** le 23/11/2026 : accueil, `/accueil/` et les 20 pages du menu.

## Ce que nous reprenons à l'identique

- **Charte couleurs** : bleu marine `#003761` (survol `#012540`), rouge `#C90C0F` (survol `#9A0507`), blanc.
- **Typographie** : Montserrat pour le texte. Pour les titres, le site utilise une police propriétaire italique « Padel », remplacée ici par **Racing Sans One** (même esprit, gratuite et avec tous les accents).
- **Logo, sigle PH, photos** : fichiers du site actuel.
- **Arborescence et adresses** : mêmes rubriques (Rest'Horizon, Le club, Padel, Autres sports, Nous trouver) et **mêmes URL** (`/les-tarifs-padel/`, `/resthorizon/`…). Le référencement existant est conservé, sans redirection à prévoir.
- **Outils de réservation** : Doinsport (terrains), Bookeo (cours particuliers, montées-descentes), Padel Kompet (inscriptions aux tournois : app.padelkompet.com/clubs/606), applications iOS et Android.

## Défauts relevés sur le site actuel (et corrigés dans la maquette)

| Constat sur le site actuel | Correction dans la maquette |
|---|---|
| La police des titres n'a pas les accents : « T l chargez notre application », « Montees descentes » | Police de titres avec accents complets |
| Texte parasite « gps vehicle tracker » dans le pied de page de toutes les pages (widget de carte) | Supprimé, lien Google Maps / Waze propre |
| Carte Google Maps intitulée « My Business Name » | Itinéraire direct vers Padel Horizon |
| La page « Salle de séminaire » de Sucy renvoie vers l'adresse **rs.lomme@**padel-horizon.com (centre de Lille) | Contact du centre de Sucy |
| Boutons « Click Here » en anglais sur les pages tarifs | Libellés en français |
| Page Badminton : « Vous êtes un mordu de la **pala** ? » (texte copié du padel) | Texte adapté par sport |
| Page d'accueil racine (`/`) : lien « Text Link » laissé en place, copyright 2015-2025 | Copyright automatique, aucun texte d'exemple |
| Pages Réservation, Cours particuliers et Tournois quasi vides (un widget seul, sans explication) | Mode d'emploi, tarifs et bouton clair sur chaque page |
| Tarifs en « 8/9 € » et « 11/12 € » peu lisibles | Prix en ligne et sur place détaillés, exemple « 32 € le terrain à 4 » |
| Pas de données structurées pour Google (horaires, adresse, FAQ) | Fiche établissement et FAQ lisibles par Google |
| Site WordPress + constructeur Breakdance : ~20 feuilles de style chargées par page | Site statique léger, images optimisées automatiquement |

## Incohérences à faire trancher par le club

Elles sont marquées `// À VALIDER` dans `src/data/club.ts`.

- [x] **Horaires** : 9h – 23h tous les jours et jours fériés, samedi 9h – 1h (confirmé).
- [x] **Squash** : plus de terrains de squash à Sucy (confirmé). Page retirée ; le menu renvoie vers Squash Horizon Paris 15.
- [x] **Hauteur sous plafond** : 10 m (corrigé par le club, auparavant 12 m).
- [x] **Terrains** : 12 de padel et 4 de badminton (confirmé).
- [ ] **Surface du complexe** : 2 800 m² (page *Badminton*) ou 5 000 m² (page *Événementiel*) ? *Non affichée.*
- [ ] **Club house** : 150 m² (site actuel) ; certains annuaires indiquent 160 m². *Maquette : 150 m².*
- [ ] **École jeunes** : la grille « 360/540 – 400/600 € » est ambiguë (mercredi/samedi × 1h/1h30). *Maquette : « de 360 à 600 € selon le jour et la durée ».*
- [ ] **Widgets Bookeo** (cours particuliers, montées-descentes) : les intégrer directement dans les nouvelles pages (aujourd'hui, la maquette renvoie vers les pages actuelles).
- [x] **Lille-Lomme** : la page racine propose de choisir le centre sur une carte de France (région parisienne → `/sucy-en-brie/`, Nord → site actuel de Lille-Lomme, inchangé).
- [ ] **Photos** : autorisation d'utiliser les photos et le logo du site actuel pour le nouveau site.
- [x] **Logo et emblème** : fichiers officiels fournis (logo « Padel Horizon Sucy-en-Brie » et emblème PH).
- [x] **Instagram** : https://www.instagram.com/padel_horizon_sucy/
- [x] **Confort** : 6 climatisations réversibles (chaud / froid) et éclairage LED au plafond.
- [x] **Cours particuliers** : 4 coachs (Victor Lostis, Gabriel Oliveira, Laurent Michel, Jules Brignone) ; 65 € en semaine (9h – 19h), 80 € le week-end, 10 cours HC 585 € (depuis le 1er novembre 2026).
- [x] **Fabrice « El Mago » Ortiz** : directeur sportif, cours individuels 75 € (lun–ven 9h – 19h), 10 cours HC 675 €, 06 30 24 01 99.
- [x] **Calendrier des tournois** : novembre et décembre 2026 repris des affiches (`src/data/tournaments.ts`) ; le mois en cours s'affiche en premier.
- [x] **Tableaux en rose** : tableaux dames ou mixte, d'après Padel Kompet (ex. P500 Dames le 14/11, P250 Mixte le 20/11).
- [ ] **Soirées PISTA** (6 et 13 novembre) : que signifie PISTA ? Une phrase d'explication pourrait être ajoutée.
- [x] **Pro shop** : location d'essai 15 € déduite de l'achat ; raquettes, sacs et tenues alignés sur le prix internet français.
- [ ] **Liens profonds Doinsport** : pour ouvrir l'appli directement sur l'écran Terrain, Cours, Montées-descentes ou Tournois, renseigner `club.app.deepLinks` (fournis par Doinsport).
- [x] **Application iOS** : https://apps.apple.com/fr/app/padel-horizon/id1504081996 (confirmé).
- [x] **Application Android** : `com.trenicom.lautreusine` est bien l'appli « Padel Horizon » (Doinsport), sur Google Play comme sur l'App Store.
- [ ] **Ouverture directe de l'appli** : demander à Doinsport le lien profond (lien universel ou adresse `xxx://`) pour ouvrir l'appli sans passer par le store.

## Pro shop : catalogue raquettes et chaussures

Le catalogue de la page Pro shop vient de l'**inventaire du club** (fichier Excel « Inventaire raquettes chaussures »), importé dans `src/data/proshop.json`. Pour le mettre à jour : `python3 scripts/import-inventaire.py Inventaire.xlsx`.

- [x] **Prix** : prix réduit du club (sinon prix initial), avec le prix initial barré et le pourcentage de remise.
- [x] **Stock** : quantités en magasin. Les étiquettes sont « En stock », « Dernière pièce » (raquette à 1 exemplaire) ou « Sur commande ». Pour les chaussures, seules les pointures en stock s'affichent, avec un filtre « Ma pointure ».
- [x] **Raquettes** : 110 (les 109 du classeur d'essai, plus la Bullpadel Orlinski). Les photos viennent du PDF, sauf Pallap JR bleue et rose (pas de photo).
- [x] **Actions** : « Réserver ma raquette » / « Réserver ma pointure » ouvre un e-mail de réservation pré-rempli vers information@ (article, prix, jour de passage) ; le paiement se fait au club en arrivant. « Contacter le club » appelle le club. Pas de bouton d'essai pour l'instant, pas de paiement en ligne.
- [ ] **Photos des chaussures et de la raquette Orlinski** : visuels produits repris des fiches en ligne (pas de photo dans le classeur). À remplacer par des photos du club ou des visuels fournis par les marques.
- [ ] **Sans prix réduit** : Head Sprint Pro 4.0 Junior (38 €) et Yonex Strider Flow (59,90 €) sont affichés au prix initial.

## Visite virtuelle

Page `/visite-virtuelle/` (onglet « Visite 3D » du menu) : visite guidée en 6 étapes, dans l'ordre du parcours en arrivant au club. On part de la devanture, on monte au bar d'accueil, puis Rest'Horizon et le pro shop. On redescend ensuite de l'autre côté vers les terrains de padel, puis le badminton, un peu caché. La description de chaque espace s'affiche en cliquant sur son nom, en bas de la photo. Des flèches discrètes sur les côtés permettent d'avancer et de revenir en arrière. En attendant les photos 360°, chaque étape montre une photo du club avec ses repères (flèche, points d'info), sans 3D : la visite fonctionne sur tous les navigateurs. La visionneuse 360° (Pannellum, libre et gratuite) ne se charge que pour les étapes qui ont une photo 360°. Un encart « Visitez le club » est placé sur l'accueil et sur la page Les installations.

- [x] **Aperçu en photos** : testé sur Chrome et Safari (ordinateur et iPhone). Navigation par flèche, boutons, barre d'étapes, clavier et balayage sur mobile.
- [ ] **Prise de vue 360°** : une photo équirectangulaire par étape, club vide, LED allumées. Mode d'emploi dans `public/visite/LISEZMOI.txt` et en tête de `src/data/visite.ts`. Les étapes peuvent passer en 360° une par une.
- [ ] **Placement des repères** : après la prise de vue, ouvrir `/visite-virtuelle/?reperes` pour relever les positions des flèches et des points d'info.
- [ ] **Étapes supplémentaires possibles** : club house, salle de séminaire, vestiaires… Il suffit d'ajouter une entrée dans `src/data/visite.ts`.

## Nouveautés du club (reels Instagram)

- [x] **Nouveaux éclairages** : réglettes LED suspendues sous la charpente. Section « Padel Horizon fait peau neuve » sur l'accueil et sur Les installations.
- [x] **Moquettes** : « moquettes de qualité sur les 12 terrains » (décision du club : ne pas mettre en avant les 6 neuves).
- [x] **Marque des moquettes** : PGR (confirmé).

## Tournois : liens Padel Kompet

- [x] Chaque tournoi du calendrier mène à sa page d'inscription Padel Kompet (`app.padelkompet.com/tournaments/<numéro>`). Les numéros sont retrouvés automatiquement à partir de la liste publique des tournois du club (club 606), relue à chaque déploiement (`npm run tournois`).
- [x] Un tournoi pas encore publié sur Padel Kompet renvoie vers la page du club. Il passe tout seul sur son lien au déploiement suivant.
- [x] **Mise à jour en direct** : le calendrier relit la liste Padel Kompet via `/api/tournois/` (mise en cache 1 h). Un tournoi publié est relié dans l'heure, sans redéploiement.
- [x] **Doubles tableaux et jeunes** : un « double tableau » donne deux liens (ex. P100 Seniors + P100 15/16 ans). La journée Jeunes donne un lien par catégorie (U10/U12, U14…).
- [x] **Mise à jour chaque nuit** (vers 4 h, heure de Paris) : la mise en ligne GitHub (`.github/workflows/deploy-ovh.yml`) reconstruit le site et le redépose chez OVH.

## Pro shop : panier et paiement

- [x] Menu Pro shop › Le pro shop / Raquettes / Chaussures.
- [x] Filtre de prix (curseur double) sur les raquettes et les chaussures.
- [x] Panier : bouton « Ajouter au panier », choix de la pointure pour les chaussures, quantité limitée au stock, icône panier en haut à droite.
- [ ] **Paiement en ligne** (carte, Apple Pay, Google Pay) : prêt, à activer avec la clé Stripe du club. Voir `docs/paiement-en-ligne.md`.

## Inventaire du pro shop

- [x] Prix et stock lus dans le Google Sheet « Inventaire pro shop Padel Horizon » (voir `docs/inventaire-google-sheet.md`). Le site se met à jour en direct, au paiement et chaque nuit.
- [ ] Partager le tableau en « Toute personne disposant du lien : Lecteur » (sinon le site garde l'inventaire importé).
- [ ] Plus tard : passer au Google Sheet du club (variable `PROSHOP_SHEET_ID`) ; décompter le stock après une vente en ligne (webhook Stripe).

## Retours d'un responsable du club

- [x] **Hauteur sous plafond** : 10 m.
- [x] **Abonnement illimité heures creuses** : 500 € par an (au lieu de 600 €).
- [x] **Sports** : uniquement padel et badminton. Retiré : service cordage, tennis au pro shop. Aucune mention de ping-pong ou d'autres sports.
- [x] **Pro shop** : message « Ici, c'est moins cher qu'ailleurs ».
- [x] **« Une glisse au top »** : retiré de la section Nouveautés.
- [ ] **Photos** : pas de nouvelles photos pour l'instant, on garde celles du site actuel (dont la photo Rest'Horizon, ancienne).
- [x] **Moquettes** : « moquettes de qualité sur les 12 terrains », sans distinguer les 6 neuves (pour ne pas dévaloriser les autres).
- [x] **Squash** : lien Squash Horizon Paris 15 retiré (menu et pied de page) ; le menu « Autres sports » devient « Badminton ». Seule reste la redirection de l'ancienne adresse /squash/ vers Les installations.

## Affiches du club (abonnements, Pack Noël)

- [x] **Abonnement heures creuses** : 1 an 500 €, 3 mois 160 €. Accès illimité aux 12 terrains de padel, du lundi au vendredi de 9h à 17h (hors jours fériés). Affiché seulement sur les tarifs padel.
- [ ] **Wallet de 100 € offert** (ancien site) : retiré, l'affiche n'en parle plus. À confirmer.
- [x] **Pack Noël** (du 1er novembre au 31 décembre) : 50 sessions à 425 € et 100 sessions à 800 €, crédits valables 18 mois, cartes divisibles, une seule carte par personne, commande uniquement par e-mail à edwin@padel-horizon.com. Padel uniquement : encart sur l'accueil et sur les tarifs padel ; il disparaît tout seul après le 31 décembre (`club.promo` dans `src/data/club.ts`).
- [x] **Photo badminton** : recadrée pour retirer les deux tables de ping-pong. Une nouvelle photo montrant les 4 terrains serait idéale.

- [x] **Montantes Descendantes** (nouveau nom, au lieu de « Montées descentes ») : l'inscription mène à l'application Padel Horizon (version web sur ordinateur, appli sur mobile). L'adresse de la page reste /montees-descentes/, comme sur le site actuel.
- [ ] **Lien direct vers l'écran Montantes Descendantes de l'appli** : à demander à Doinsport (`club.app.deepLinks.upDown`).

## Réservations : liens vers l'application

- [x] **Sur ordinateur**, chaque bouton ouvre la bonne page de l'application web Doinsport. La connexion (ou l'inscription) est demandée au moment de réserver.
  - Session padel ou badminton : choix de l'activité.
  - Cours (cours particuliers) : réservation des cours.
  - Montantes Descendantes : réservation des événements.
  - Tournois : Padel Kompet.
- [x] **Sur iPhone**, les boutons passent par le lien de l'appli `padelhorizon-link.doinsport.club` (Branch, géré par Doinsport). L'appli s'ouvre si elle est installée, sinon l'App Store.
- [x] **Sur Android**, l'appli est ouverte par son identifiant, sinon Google Play. Le domaine de liens Doinsport n'est pas configuré pour Android (assetlinks absent), d'où ce passage par l'identifiant.
- [ ] **Écran précis dans l'appli** : testé sur iPhone, l'appli s'ouvre toujours sur son accueil, quel que soit le format du lien (chemin, paramètres Branch). Pour arriver directement sur Cours, Montantes Descendantes ou Réservation, demander à Doinsport un lien Branch par écran (à renseigner dans `club.app.deepLinks`). Leur demander aussi d'activer les liens d'application Android (assetlinks).

## Partenariat PISTA (actualité ajoutée le 24/11/2026)

- [x] Bloc en tête des Actualités, rédigé d'après la vidéo Instagram du club (vidéo intégrée : `public/videos/padel-horizon-x-pista.mp4`).
- [ ] Liens App Store / Google Play de PISTA repris des fiches publiques : à vérifier par le club.

## Page d'accueil : 4 centres (24/11/2026)

- [x] Squash Horizon (Paris 15e) ajouté sur la carte, lien vers https://squash-horizon.fr/.
- [ ] **Aubagne** (`/aubagne/`) : page « bientôt » rédigée d'après les annonces publiques (Padel Magazine, Le Moniteur, LinkedIn du projet) : 13 terrains (10 couverts + 3 extérieurs), 12 m sous plafond, ouverture prévue en 2027, près de la ZA des Paluds et des A50 / A52 ; piscine couverte de 25 m, beach-volley, pétanque, studios et coworking dans le complexe. À faire valider par le club (chiffres, date, ce qui dépend vraiment de Padel Horizon).

## CGV (page créée le 24/11/2026)

- [x] Page `/conditions-generales-de-ventes/` : texte du site actuel repris mot pour mot (mise à jour du 14 mai 2024), liens « CGV » du site pointés dessus.
- [ ] **Les CGV ne couvrent que les réservations** (terrains, cours, événements). Avant d'activer le paiement du pro shop (Stripe), le club doit ajouter un article sur la **vente de produits en ligne** : retrait au club, délai de retrait, droit de rétractation de 14 jours (et ses exceptions), retours/échanges, garanties légales, prix TTC. À faire rédiger/valider par le club (ou son conseil), pas par nous.
- [ ] Le texte comporte quelques coquilles d'origine (« CVG », « recréditassions », « Montées Descentes ») : à corriger seulement si le club le souhaite.
- [ ] `/carrieres/` redirige vers « Nous trouver » : le club recrute-t-il toujours (Équipier d'accueil polyvalent, CDI temps partiel) ? Si oui, recréer une page Carrières.

