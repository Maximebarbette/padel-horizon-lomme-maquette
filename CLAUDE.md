# Site Padel Horizon (Sucy-en-Brie)

Site du centre Padel Horizon de Sucy-en-Brie, publié sur **https://padel-horizon.com**, installé dans l'hébergement OVH du club à côté du WordPress qui sert les pages de Lille-Lomme.
Guide complet (fonctionnel, technique, sécurité) : `docs/passation.md`. Installation sur OVH : `docs/ovh.md`.

## Façon de travailler

- **Langue :** français, simplement. Les personnes qui font les demandes ne sont pas forcément développeurs : expliquer le résultat, pas le code.
- **Branche :** ne jamais modifier `main` directement. Travailler sur une branche, puis proposer la modification (pull request) : une personne du club relit et valide. **Toute modification validée sur `main` est mise en ligne automatiquement** sur padel-horizon.com (3 à 5 minutes).
- **Vérifier avant de proposer :** `npm ci` puis `npm run build` (Node 22). Le build doit réussir.
- **Périmètre :** garder l'organisation, la charte et les **adresses des pages** (Google, affiches, QR codes). Une page renommée demande une redirection dans `ovh/htaccess-bloc.txt`.
- **Charte :** bleu `#003761` (survol `#012540`), rouge `#C90C0F` (survol `#9A0507`), blanc ; polices Montserrat (texte) et Racing Sans One (titres).
- **Contenu :** uniquement Padel Horizon. **Ne jamais inventer de fait sur le club** (tarif, horaire, équipement) : demander la bonne information, ou noter la question dans `docs/audit-et-points-a-valider.md`.
- **Sécurité :** aucun mot de passe, aucune clé ni aucun accès dans le code ou dans la conversation. Les réglages secrets sont chez OVH (`padel-config.php`, hors du dossier web) et dans les secrets GitHub.
- **Lille-Lomme :** ne pas y toucher. Ses 25 pages restent sur le WordPress, à leur adresse (liste dans `src/data/lomme.mjs`). Le nouveau site ne doit jamais créer une page à l'une de ces adresses.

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
| Pages de Lille-Lomme (ne pas modifier) | `src/data/lomme.mjs` |

### Services externes

- **Doinsport (réservations) :** liens `club.links.booking`, `privateLessons`, `upDown` ; sur mobile, ouverture de l'application par le script de `src/layouts/Base.astro`.
- **Padel Kompet** (club 606) : `https://api.padelkompet.com/api/tournaments?club=606`.
- **Google Sheet de l'inventaire du pro shop** : stock et prix saisis par le personnel, partagé en lecture par lien. Voir `docs/inventaire-google-sheet.md`.
- **Stripe :** pas configuré (V1 sans paiement en ligne). Voir `docs/paiement-en-ligne.md`.

Points ouverts : `docs/audit-et-points-a-valider.md`.
