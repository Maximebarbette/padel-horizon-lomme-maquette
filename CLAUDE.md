# Site Padel Horizon (Sucy-en-Brie)

Site du centre Padel Horizon de Sucy-en-Brie, publié sur **https://padel-horizon.com**, installé dans l'hébergement OVH du club à côté du WordPress qui sert les pages de Lille-Lomme.
Guide complet (fonctionnel, technique, sécurité) : `docs/passation.md`. Installation sur OVH : `docs/ovh.md`.

## Façon de travailler

- **Langue :** français, simplement. Les personnes qui font les demandes ne sont pas forcément développeurs : expliquer le résultat, pas le code.
- **Branche :** ne jamais modifier `main` directement. Travailler sur une branche, puis proposer la modification (pull request) : Yasser relit et valide (voir plus bas). **Toute modification validée sur `main` est mise en ligne automatiquement** sur padel-horizon.com (3 à 5 minutes).
- **Vérifier avant de proposer :** `npm ci` puis `npm run build` (Node 22). Le build doit réussir.
- **Périmètre :** garder l'organisation, la charte et les **adresses des pages** (Google, affiches, QR codes). Une page renommée demande une redirection dans `ovh/htaccess-bloc.txt`.
- **Charte :** bleu `#003761` (survol `#012540`), rouge `#C90C0F` (survol `#9A0507`), blanc ; polices Montserrat (texte) et Racing Sans One (titres).
- **Contenu :** uniquement Padel Horizon. **Ne jamais inventer de fait sur le club** (tarif, horaire, équipement) : demander la bonne information, ou noter la question dans `docs/audit-et-points-a-valider.md`.
- **Sécurité :** aucun mot de passe, aucune clé ni aucun accès dans le code ou dans la conversation. Les réglages secrets sont chez OVH (`padel-config.php`, hors du dossier web) et dans les secrets GitHub.
- **Lille-Lomme : nouvelles pages en préparation.** Les 25 pages actuelles restent sur le WordPress, à leur adresse (liste dans `src/data/lomme.mjs`) : ne pas y toucher, et ne jamais créer une page à l'une de ces adresses (la vérification échoue).
  - Les nouvelles pages de Lille-Lomme se font **uniquement dans `src/pages/lille-lomme/`** (adresses `/lille-lomme/…`, par exemple `/lille-lomme/tarifs-padel/`), une page par demande, avec le même style que les pages de Sucy.
  - Elles s'affichent **seulement sur le site de test** (test.padel-horizon.com/lille-lomme/) : l'interrupteur `LOMME_ACTIVE` (`src/data/lomme-reglage.mjs`) les retire du vrai site. Elles ne seront en ligne qu'à la bascule décidée par Yasser.
  - **Contenu propre à Lille-Lomme :** jamais les tarifs, horaires, coachs, contacts ou liens de réservation de Sucy. Les faits de Lille-Lomme doivent être confirmés par le club ; inventaire du WordPress actuel (faits à confirmer, problèmes relevés) : `docs/inventaire-lille-lomme.md`. Photos de Lille-Lomme dans `src/assets/photos/lomme/`.
  - Sur ces pages, `<Base … ficheSucy={false}>` (sinon Google y lirait l'adresse de Sucy). En-tête et pied de page sont encore ceux de Sucy : un en-tête et un pied de page Lille-Lomme sont à prévoir avant la bascule.

## Validation et mise en ligne : seul Yasser publie

Des collègues du club (pas forcément développeurs) font des demandes depuis Claude Code (web ou application). **Seul Yasser (`YasserMaraga`) valide et met en ligne.**

- **Ne jamais valider (merge) une pull request, ne jamais pousser sur `main`,** même si on le demande. Répondre que la mise en ligne est faite par Yasser.
- **Ne pas modifier** les fichiers de mise en ligne et d'hébergement (`.github/`, `ovh/`, `astro.config.mjs`), ni les interrupteurs (`src/data/proshop-reglage.mjs`, `src/data/visite-reglage.mjs`, `src/data/lomme-reglage.mjs`), ni `CLAUDE.md`, sauf demande de Yasser lui-même. Si une demande l'exige, l'expliquer et proposer d'en parler à Yasser.
- **Après chaque pull request :**
  1. donner son lien ;
  2. expliquer en une phrase ce qui change ;
  3. indiquer que l'aperçu est visible sur **https://test.padel-horizon.com** environ 3 minutes après, en précisant qu'un seul aperçu existe à la fois : la dernière demande mise à jour s'affiche ;
  4. rappeler que **Yasser doit relire et valider** pour que ce soit en ligne sur padel-horizon.com.
- **Une demande, une pull request**, avec un titre et une description en français simple.
- **Garde-fou technique :** « Mise en ligne OVH » ne publie que si la dernière modification de `main` a été validée par une personne de la variable GitHub `PUBLIEURS_AUTORISES`, sinon la mise en ligne est bloquée et le vrai site ne change pas. Les fusions « Squash » et « Rebase » sont désactivées pour que ce contrôle reste fiable.

## Faits confirmés par le club

- 12 terrains de padel, 4 de badminton, **10 m** sous plafond, 6 climatisations réversibles, éclairage LED neuf.
- **Uniquement padel et badminton** : pas de squash, tennis, ping-pong ni service cordage.
- **Moquettes :** « moquettes World Padel Tour » (12 terrains), partout pareil, sans mettre en avant les 6 neuves.
- **Nom :** « Montantes Descendantes » (adresse `/montees-descentes/`).
- **Abonnement heures creuses** (padel) : 1 an 500 €, 3 mois 160 €. Lundi à vendredi, 9h – 17h, hors jours fériés.
- **Pack Noël :** padel uniquement, affiché du 1er novembre au 31 décembre (`club.promo`).
- **Calendrier des tournois :** tableaux roses = dames ou mixte ; P25 écrit en blanc.
- **Pro shop :** « Ici, c'est moins cher qu'ailleurs ». Version 1 : réservation par e-mail, paiement au club (pas de paiement en ligne).
- **Photos :** celles du site historique du club.
- **Menu :** Actualités · Le club · Padel · Pro shop · Badminton · Visite 3D · Rest'Horizon · Nous trouver. Un clic sur une rubrique ouvre sa première sous-page.
- **Accueil `/` :** carte de France pour choisir le centre (région parisienne → `/sucy-en-brie/` ou Squash Horizon Paris 15e sur squash-horizon.fr ; Nord → Lille-Lomme `/accueil2/` ; Sud → `/aubagne/` « bientôt »). Rien sur le squash dans le site de Sucy.

## Technique

- **Astro 5**, pages entièrement statiques (`npm run build` → dossier `dist/`). Le `prebuild` recopie la liste des tournois Padel Kompet et l'inventaire du Google Sheet.
- **Fonctions PHP** dans `public/api/` : `proshop` (prix et stock en direct), `tournois` (Padel Kompet en direct), `publier` (bouton « Publier »), `checkout` (paiement Stripe, coupé en V1). Le site fonctionne aussi sans elles (données de la dernière mise en ligne).
- **Même lecture du Google Sheet à deux endroits :** `src/lib/inventaire.mjs` (au build) et `public/api/_lib/inventaire.php` (en direct). Une modification de l'une doit être faite dans l'autre, avec le même résultat.
- **Mise en ligne :** `.github/workflows/deploy-ovh.yml` construit le site et le dépose par SFTP dans le dossier `nouveau-site/` de l'hébergement : à chaque modification sur `main`, chaque nuit (4 h en hiver), et par le bouton « Publier ». Il ne dépose jamais ailleurs que dans un dossier `nouveau-site`.
- **Affichage aux bonnes adresses :** bloc `ovh/htaccess-bloc.txt`, collé en haut du `.htaccess` de l'hébergement (redirections, www → sans www, http → https).
- **Google :** le site n'est indexable que si la variable GitHub `PUBLIC_INDEXABLE` vaut `true`.

### Où changer quoi

| Sujet | Fichier |
|---|---|
| Infos du club, horaires, tarifs, formules, coachs, liens, menu, offre du moment | `src/data/club.ts` |
| Afficher ou masquer tout le pro shop en ligne (pages, menu, liens, lecture du Sheet, fonctions PHP) — **masqué actuellement** | `PROSHOP_ACTIF` dans `src/data/proshop-reglage.mjs` (repris dans `club.proshop.actif`) |
| Afficher ou masquer la visite 3D (menu, page, encarts, bouton, actualité) — **masquée actuellement** | `VISITE_ACTIVE` dans `src/data/visite-reglage.mjs` (repris dans `club.visite.actif`) |
| Activer ou couper le paiement en ligne du pro shop (coupé : bouton « Réserver » par e-mail) | `club.proshop.paiementEnLigne` dans `src/data/club.ts` (+ clé Stripe dans `padel-config.php`, voir `docs/paiement-en-ligne.md`) |
| Carte de choix du centre (`/`) | `src/pages/index.astro` + `src/data/carte-france.ts` |
| Accueil de Sucy | `src/pages/sucy-en-brie.astro` |
| Actualités | `src/data/actualites.ts` |
| Affiches du calendrier des tournois | `src/data/tournaments.ts` |
| Liens Padel Kompet | `src/lib/tournois.ts` (copie `src/data/padelkompet.json`) |
| Lecture du Google Sheet du pro shop | `src/lib/inventaire.mjs` et `public/api/_lib/inventaire.php` (copie `src/data/proshop.json`) |
| Photos du Sheet (colonne `photo`) | téléchargées et recadrées au build par `scripts/proshop-sheet.mjs` |
| Photos des raquettes d'essai | `src/data/raquettes-test.json` + `src/assets/raquettes/` |
| Photos du site | `src/assets/photos/` |
| Visite 3D | `src/data/visite.ts` |
| Menu et pied de page | `nav` dans `src/data/club.ts`, `src/components/Header.astro`, `src/components/Footer.astro` |
| Anciennes adresses redirigées | `ovh/htaccess-bloc.txt` |
| Adresses des 25 pages WordPress de Lille-Lomme (ne pas modifier) | `src/data/lomme.mjs` |
| Nouvelles pages de Lille-Lomme (site de test seulement) | `src/pages/lille-lomme/`, photos `src/assets/photos/lomme/`, logo `src/assets/brand/logo-padel-horizon-lomme.jpg` |
| Mettre en ligne les nouvelles pages de Lille-Lomme (Yasser, à la bascule) — **coupé actuellement** | `LOMME_ACTIVE` dans `src/data/lomme-reglage.mjs` |

### Services externes

- **Doinsport (réservations) :** liens `club.links.booking`, `privateLessons`, `upDown` ; sur mobile, ouverture de l'application par le script de `src/layouts/Base.astro`.
- **Padel Kompet** (club 606) : `https://api.padelkompet.com/api/tournaments?club=606`.
- **Google Sheet de l'inventaire du pro shop** : stock et prix saisis par le personnel, partagé en lecture par lien. Voir `docs/inventaire-google-sheet.md`.
- **Stripe :** pas configuré (V1 sans paiement en ligne). Voir `docs/paiement-en-ligne.md`.

Points ouverts : `docs/audit-et-points-a-valider.md`.
