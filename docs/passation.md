# Guide de passation du nouveau site Padel Horizon (Sucy-en-Brie)

Ce guide est destiné au club : la direction, le manager et le développeur. Il explique ce qu'est le nouveau site, ce qui vous est remis, comment le mettre en ligne sur votre hébergement OVH actuel sans toucher au site de Lille-Lomme, comment le sécuriser et comment le modifier vous-mêmes ensuite, par exemple avec Claude Code.

---

## 1. L'essentiel en une page

- **Le nouveau site remplace uniquement les pages de Sucy-en-Brie.** Mêmes rubriques et mêmes adresses qu'aujourd'hui (`/padel/`, `/les-tarifs-padel/`, `/proshop/`…), même charte (bleu `#003761`, rouge `#C90C0F`), mêmes photos.
- **On ne change pas d'hébergeur.** Le site s'installe dans votre hébergement OVH actuel, à côté du WordPress, aux adresses `https://padel-horizon.com` et `https://www.padel-horizon.com`. Le nom de domaine, le DNS, les e-mails `@padel-horizon.com` et DNSSEC ne bougent pas.
- **Lille-Lomme n'est pas touché.** Ses 25 pages (`/accueil2/`, les pages en `-2`, `/flechette/`, `/badminton2/`) restent servies par WordPress, exactement comme aujourd'hui.
- **Aucun fichier WordPress n'est remplacé.** Le nouveau site est rangé dans un dossier à part, `nouveau-site/`. Un bloc de quelques lignes, collé en haut du fichier `.htaccess` de l'hébergement, l'affiche aux bonnes adresses.
- **Retour arrière en une minute.** On supprime ce bloc, et WordPress reprend tout immédiatement.
- **Version 1 sans paiement en ligne.** Au pro shop, le bouton « Réserver » ouvre un e-mail pré-rempli. L'article est mis de côté, puis payé et retiré au club. Le paiement en ligne est déjà prêt et se réactive par un seul réglage, le jour où le club le souhaite.
- **Après la passation, le club est autonome.** Le code, les comptes et les réglages secrets sont au nom du club. Les modifications se font en demandant en français à Claude Code (ou par votre développeur), puis la mise en ligne est automatique.

---

## 2. Le fonctionnel : ce que fait le site

### Les pages

27 pages, dont :

| Rubrique | Pages |
|---|---|
| Accueil `/` | Carte de France pour choisir son centre : Sucy-en-Brie, Lille-Lomme (site actuel), Squash Horizon Paris 15e, Aubagne « bientôt » |
| Accueil de Sucy | `/sucy-en-brie/` : accès rapides (réserver un terrain, tournois, Montantes Descendantes, cours particuliers), sports, tarifs, offre du moment, club house, FAQ |
| Le club | Les installations, Le club house, Événementiel, Entreprises, La salle de séminaire |
| Padel | Le padel, Les tarifs padel, L'école de padel, Tournois (calendrier), Montantes Descendantes, Cours particuliers |
| Pro shop | Catalogue raquettes et chaussures (filtres, recherche, pointures), réservation par e-mail |
| Badminton | Le badminton, Tarifs badminton |
| Autres | Actualités, Visite 3D, Rest'Horizon, Nous trouver, Réservation, CGV, Mentions légales, Aubagne |

### D'où viennent les informations

| Information | Source | Mise à jour |
|---|---|---|
| Horaires, tarifs, formules, coachs, liens, menu, offre du moment | Fichier `src/data/club.ts` | Par une modification du code (Claude Code ou développeur) |
| Offre du moment (Pack Noël) | `club.promo` dans `src/data/club.ts` | Affichée automatiquement entre deux dates (aujourd'hui du 1er novembre au 31 décembre) |
| Actualités | `src/data/actualites.ts` | Par une modification du code |
| Affiches du calendrier des tournois | `src/data/tournaments.ts` | Par une modification du code |
| Liens d'inscription aux tournois | Padel Kompet (club 606), lu automatiquement | Chaque nuit, et à chaque mise en ligne |
| Prix, stock et photos du pro shop | **Google Sheet « Inventaire pro shop Padel Horizon »**, rempli par le personnel | Chaque nuit, ou tout de suite avec le bouton « Publier » (page `/publier/`, protégée par mot de passe) |
| Réservations de terrains, cours, Montantes Descendantes | Doinsport (site et application Padel Horizon) | Rien à faire : le site renvoie vers Doinsport |

### Ce que le personnel peut faire sans développeur

- **Pro shop :** changer un prix, un stock, ajouter un article ou une photo dans le Google Sheet, puis cliquer sur « Publier ». Le site est à jour 3 à 5 minutes plus tard. Sans clic, la mise à jour se fait seule chaque nuit.
- Tout le reste (textes, tarifs, horaires, actualités, affiches, photos du site) passe par une modification du code. Voir la partie 5 : avec Claude Code, il suffit de le demander en français.

### Ce qui reste à valider par le club

Liste à jour dans `docs/audit-et-points-a-valider.md`, notamment :
- l'autorisation d'utiliser les photos et le logo du site actuel ;
- la surface du complexe (2 800 m² ou 5 000 m² ?), non affichée pour l'instant ;
- la grille de prix de l'école jeunes ;
- le sens de « PISTA » (soirées) ;
- les liens Doinsport pour ouvrir l'application directement sur le bon écran.

---

## 3. Le technique : comment c'est construit

- **Le site est fabriqué à l'avance.** Ce sont des pages HTML toutes prêtes, générées avec Astro (Node.js 22). Il n'y a ni base de données, ni espace d'administration, ni extension à mettre à jour. C'est le principal gain de sécurité par rapport à WordPress.
- **Quatre petites fonctions en PHP** (dossier `api/`) complètent les pages :

| Fonction | Rôle | Nécessaire au départ ? |
|---|---|---|
| `api/proshop/` | Prix et stock en direct depuis le Google Sheet | Non : sans elle, le site affiche les prix et le stock de la dernière mise en ligne |
| `api/tournois/` | Liste Padel Kompet en direct | Non : sans elle, le calendrier affiche les tournois de la dernière mise en ligne |
| `api/publier/` | Bouton « Publier » du pro shop | Utile au personnel. Demande un mot de passe et une clé GitHub |
| `api/checkout/` | Paiement en ligne (Stripe) | Non : coupé en version 1 |

  Testé : le site fonctionne entièrement sans ces fonctions (pro shop et calendrier compris). On peut donc démarrer avec des pages seules, puis les activer ensuite.
- **La mise en ligne est automatique.** Le code est sur GitHub. À chaque modification validée, GitHub construit le site et le dépose par SFTP dans le dossier `nouveau-site/` de l'hébergement (fichier `.github/workflows/deploy-ovh.yml`). La même opération tourne chaque nuit, à 4 h en hiver (heure de Paris), pour reprendre le Google Sheet et Padel Kompet.
- **Deux sécurités sont intégrées au dépôt :** il ne dépose que dans un dossier nommé `nouveau-site` (jamais à la racine de WordPress), et il refuse de déposer dans `www` une version « maquette » non indexable par Google.
- **Les réglages secrets ne sont jamais dans le code.** Les accès SFTP sont dans les « secrets » GitHub. Le mot de passe « Publier », la clé GitHub et la future clé Stripe sont dans un fichier `padel-config.php` placé chez OVH, à la racine de l'hébergement, hors du dossier web. Le dossier `api/_lib/` (code, données, cache) est interdit d'accès depuis le web.

### Schéma

```
Visiteur → https://padel-horizon.com (hébergement OVH, comme aujourd'hui)
              │
              ├─ page du nouveau site ?  → dossier « nouveau-site/ » (pages prêtes + fonctions PHP)
              └─ sinon                    → WordPress, comme aujourd'hui (Lille-Lomme, /wp-admin/, /wp-content/…)

GitHub (code du club) ── modification validée / chaque nuit / bouton « Publier » ──► construit le site ──► SFTP ──► nouveau-site/
```

### Adresses

- `https://padel-horizon.com` est l'adresse principale.
- `https://www.padel-horizon.com` et `http://…` sont redirigées automatiquement vers `https://padel-horizon.com`, en gardant le chemin de la page.
- Les anciennes adresses disparues sont redirigées : `/accueil/`, `/squash/`, `/le-club/`, `/carrieres/`, `/comment-payer-en-ligne/`, `/main5/`, `/wp-sitemap.xml`.
- Le DNS et le certificat ne changent pas : les deux adresses pointent déjà vers l'hébergement OVH.

---

## 4. Ce qui est remis au club

| Élément | Contenu | Remarque |
|---|---|---|
| **Dépôt GitHub du site** | Code source complet, version OVH, avec la documentation | Placé dans un compte GitHub du club. Contient le fichier `CLAUDE.md`, que Claude Code lit automatiquement |
| **Bloc `.htaccess`** | `ovh/htaccess-bloc.txt` | À coller en haut du `.htaccess` de l'hébergement |
| **Modèle de réglages secrets** | `ovh/padel-config.exemple.php` | À copier sous le nom `padel-config.php`, hors du dossier web, puis à remplir par le club |
| **Google Sheet du pro shop** | Inventaire (raquettes, chaussures, prix, stock, photos) | Propriété transférée à un compte Google du club, ou copie dans son Drive |
| **Documentation** | Ce guide, `docs/ovh.md` (installation pas à pas), `docs/inventaire-google-sheet.md` (le Sheet), `docs/paiement-en-ligne.md` (pour plus tard), `docs/audit-et-points-a-valider.md` | Dans le dépôt |

**Aucun mot de passe n'est transmis par Anthony.** Le club crée lui-même ses accès : SFTP, mot de passe « Publier », clé GitHub, plus tard Stripe. Rien ne doit transiter par e-mail ni par une conversation avec une IA.

### Ce qu'Anthony prépare avant la remise

1. **Un dépôt propre pour le club,** contenant uniquement la version OVH (fait : c'est ce dépôt).
2. **Un `CLAUDE.md` réécrit pour le club,** avec les règles, les faits confirmés et le tableau « où changer quoi » (fait).
3. **La mise en ligne automatique depuis la branche principale `main`** (fait). Le dépôt GitHub du club est à renseigner dans `padel-config.php` (`GITHUB_REPO`) pour le bouton « Publier ».
4. **L'identifiant du nouveau Google Sheet,** une fois qu'il appartient au club (réglage `PROSHOP_SHEET_ID`).
5. **Les photos ajoutées dans le Sheet,** qui doivent être accessibles depuis un compte du club et non depuis le Drive d'Anthony.

### Ce que le club fournit ou décide

- Un **compte GitHub du club**. Une « organisation » gratuite suffit, avec au moins deux administrateurs.
- L'**offre d'hébergement OVH** et sa **version de PHP** (8.1 ou plus, avec les extensions curl et mbstring), seulement si les fonctions PHP sont activées.
- Un **accès SFTP** pour la mise en ligne automatique, créé par le club.
- Un **compte Google du club** pour le Sheet du pro shop.
- **Qui valide les modifications** avant leur mise en ligne.
- Un **abonnement Claude** incluant Claude Code, si le club choisit cette façon de modifier le site.

---

## 5. Brancher Claude Code (à faire en premier)

### Pourquoi commencer par là

Claude Code est un assistant qui lit tout le code et toute la documentation du site. Une fois branché sur le dépôt, il peut **guider pas à pas chaque étape de la mise en ligne** (partie 6), répondre aux questions sur le fonctionnement du site, puis faire les modifications futures. On le branche donc **avant** de commencer l'installation : le développeur s'appuie sur lui à chaque étape.

### Ce qu'il faut

- Un **compte GitHub** avec accès au dépôt du site.
- Un **abonnement Claude** incluant Claude Code (compte du club ou du développeur).
- Rien à installer si on l'utilise dans le navigateur. Il existe aussi une application de bureau et une version pour le terminal (documentation officielle : code.claude.com).

### Le brancher, étape par étape (version navigateur)

1. Ouvrir **claude.ai/code** et se connecter avec le compte Claude.
2. **Relier le compte GitHub** quand Claude le propose, et autoriser l'accès au dépôt du site (`padel-horizon-site`).
3. Choisir ce dépôt et démarrer une session.
4. Claude lit automatiquement le fichier `CLAUDE.md` du dépôt : il connaît alors les règles du site, la charte, les faits confirmés du club et l'emplacement de chaque contenu.

### La première demande à lui faire

> « Lis `docs/passation.md` et `docs/ovh.md`. Je dois installer ce site sur notre hébergement OVH sans toucher aux pages de Lille-Lomme. Guide-moi étape par étape, en commençant par la sauvegarde et la sécurité. Attends que je te confirme chaque étape avant de passer à la suivante. »

### Ce que Claude Code fait, et ce qu'il ne fait pas

- **Il fait :** expliquer, vérifier le code, préparer les fichiers, dire où cliquer et quoi vérifier, modifier le site sur demande, vérifier que le site se construit.
- **Il ne fait pas :** il n'a **aucun accès à OVH** et n'en a pas besoin. Les clics dans l'espace client OVH, le dépôt du bloc `.htaccess` et les réglages secrets sont faits par une personne du club, guidée par Claude.
- **Ne jamais lui donner de mot de passe** (OVH, SFTP, WordPress, Stripe…). Les accès se saisissent directement chez OVH et dans les réglages secrets de GitHub.

### Ensuite, pour toutes les modifications du site

```
Demande en français (« Change le tarif heures creuses à 9 € »)
   → Claude Code modifie le code, vérifie que le site se construit, et propose la modification sur GitHub
   → une personne du club relit et valide (« Merge »)
   → GitHub met le site en ligne tout seul (3 à 5 minutes)
```

### Exemples de demandes

- « Mets à jour les horaires du 24 décembre : fermeture à 18h. »
- « Ajoute une actualité sur le tournoi du 14 décembre, avec cette affiche. »
- « Remplace la photo de la page Rest'Horizon par celle-ci. »
- « Ajoute l'abonnement heures creuses à 6 mois à 290 € sur la page des tarifs padel. »
- « Réactive le paiement en ligne du pro shop. » Il faudra aussi la clé Stripe du club, à ajouter dans `padel-config.php` et non dans le code.

### Bonnes pratiques

- **Toujours relire avant de valider.** Toute modification passe par une proposition sur GitHub, validée par une personne du club. Recommandation : activer la protection de la branche `main` dans GitHub (Settings → Branches), pour que rien ne parte en ligne sans validation.
- **Ne jamais donner de mot de passe à Claude.** Claude Code n'a besoin d'aucun accès OVH : il modifie le code, et GitHub s'occupe de la mise en ligne.
- **Vérifier les faits.** Claude ne doit pas inventer d'informations sur le club. Donnez-lui les bons chiffres, les dates et les tarifs.
- **En cas d'erreur en ligne,** annuler la modification dans GitHub (« Revert »). Le site précédent revient en quelques minutes.

---

## 6. Mise en ligne, étape par étape

Le détail technique est dans `docs/ovh.md`. Voici le déroulé. **À chaque étape, demander à Claude Code de guider** (« Guide-moi pour l'étape 2 », « Qu'est-ce que je dois vérifier maintenant ? »).

### Étape 1 : préparer et sécuriser (club, avant toute installation)

- Faire une **sauvegarde complète** du WordPress (fichiers et base) et une copie du fichier `www/.htaccess`.
- Faire le **nettoyage de sécurité** décrit dans la partie 7.

### Étape 2 : installer sur une adresse de test (aucun effet sur le vrai site)

1. OVH → Hébergement → Multisite : ajouter `test.padel-horizon.com`, avec un dossier `test-nouveau-site` et le certificat SSL.
2. Déposer le bloc `.htaccess` dans `test-nouveau-site/`.
3. Créer `padel-config.php` à la racine de l'hébergement.
4. Dans GitHub, enregistrer les accès SFTP, puis régler le dossier de dépôt sur `test-nouveau-site/nouveau-site`.
5. Lancer la mise en ligne (onglet Actions de GitHub), puis tout vérifier sur `https://test.padel-horizon.com`.

À vérifier : les pages, les liens de réservation, le calendrier, le pro shop et ses e-mails de réservation. C'est aussi le moment de faire relire les contenus par le manager et la direction.

### Étape 3 : la bascule (un mardi ou mercredi matin, hors ouverture d'inscriptions de tournoi)

1. Dans GitHub, régler le dossier de dépôt sur `www/nouveau-site` et passer `PUBLIC_INDEXABLE` à `true` (le site devient visible par Google), puis lancer la mise en ligne.
2. Coller le bloc **tout en haut** de `www/.htaccess`, avant `# BEGIN WP Rocket`.
3. Vider le cache WP Rocket.

### Étape 4 : contrôles

- `https://padel-horizon.com` et `https://www.padel-horizon.com` affichent le nouveau site, avec le cadenas.
- Les pages de Lomme (`/accueil2/`, plusieurs pages en `-2`) sont identiques à avant, formulaires compris.
- `/wp-admin/` fonctionne.
- Les anciennes adresses sont bien redirigées.
- Un e-mail `@padel-horizon.com` est bien envoyé et reçu (normalement non concerné).

### Retour arrière

Supprimer le bloc dans `www/.htaccess`, de `# BEGIN Nouveau site Padel Horizon` à `# END Nouveau site Padel Horizon`. WordPress reprend tout immédiatement. Le dossier `nouveau-site/` peut rester en place.

### Après la bascule

- **Google Search Console :** déclarer le plan du site `https://padel-horizon.com/sitemap-index.xml`, puis surveiller les erreurs pendant 2 à 4 semaines.
- **Personnel :** prévenir que les anciennes pages de Sucy restent visibles dans l'administration WordPress, mais ne s'affichent plus sur le site.

---

## 7. Sécurité

### Ce que le nouveau site améliore

- Les pages de Sucy deviennent des fichiers fixes : pas de base de données, pas de page de connexion, pas d'extension. C'est ce qui est le plus souvent visé sur un WordPress.
- Le site peut être reconstruit à l'identique depuis GitHub à tout moment, et il est redéposé chaque nuit.
- Les réglages secrets sont hors du dossier web, et les fichiers internes des fonctions PHP sont inaccessibles.
- Des en-têtes de sécurité sont envoyés avec chaque page.

### Ce qu'il ne règle pas, à dire clairement

Le nouveau site est installé **dans le même hébergement que le WordPress**, qui continue de servir Lomme. Si le WordPress est piraté, la personne malveillante peut modifier n'importe quel fichier de l'hébergement, y compris le `.htaccess` et le nouveau site. C'est le scénario typique d'une redirection vers un site malveillant. **La sécurité du WordPress reste donc indispensable** tant que Lomme y est.

### Liste à faire avant la mise en ligne (club)

1. **Mettre à jour** WordPress, son thème et toutes les extensions (Breakdance, WP Rocket…). Supprimer les extensions et les thèmes inutilisés.
2. **Supprimer** les comptes administrateur WordPress inutiles.
3. **Changer tous les mots de passe :** compte client OVH, FTP, base de données, administrateurs WordPress.
4. **Activer la double authentification** sur le compte OVH, sur GitHub et, si possible, sur les administrateurs WordPress.
5. **Contrôler le `.htaccess`** et les fichiers modifiés récemment. Garder une copie de référence du `.htaccess` pour la comparer régulièrement.
6. **Utiliser SFTP** plutôt que FTP. Si l'offre OVH le permet, créer un utilisateur dédié à la mise en ligne, limité au dossier `nouveau-site`.
7. **Vérifier les sauvegardes automatiques** OVH, et savoir comment en restaurer une.

### Ensuite

- **Google Search Console :** elle prévient par e-mail si Google détecte un piratage ou une redirection malveillante.
- Une **surveillance** de la page d'accueil (outil gratuit de type « uptime ») qui alerte si elle ne répond plus ou si son contenu change.
- **Sur GitHub :** peu de personnes avec un droit d'écriture, double authentification obligatoire, protection de la branche `main`.
- Une **clé GitHub du bouton « Publier »** limitée au seul dépôt du site et au seul droit « Actions ».
- **À terme,** sortir Lomme du WordPress ou mettre ce WordPress sur un hébergement séparé, pour supprimer ce risque partagé.

---

## 8. Fin de la passation : le club seul propriétaire

À la fin de la passation, le site doit appartenir entièrement au club, et **Anthony ne doit plus avoir aucun accès**. Voici ce qu'il faut faire, dans l'ordre.

### 1. Le code (GitHub)

Deux possibilités :
- **Transfert du dépôt (recommandé).** Anthony transfère le dépôt `padel-horizon-site` au compte ou à l'organisation GitHub du club (Settings → Danger Zone → Transfer ownership). L'historique, les réglages et la mise en ligne automatique sont conservés, et l'ancienne adresse redirige vers la nouvelle.
- **Nouveau dépôt du club.** Le club crée son propre dépôt et y met le code (copie du dépôt ou ZIP). Anthony supprime ensuite le sien.

Dans les deux cas, le club vérifie la liste des accès (Settings → Collaborators and teams) et **retire Anthony** s'il y apparaît.

### 2. Le stock du pro shop (indispensable avant la mise en ligne)

**Aujourd'hui, le pro shop lit un Google Sheet situé dans le Google Drive d'Anthony.** Tant que c'est le cas, Anthony garde la main sur les prix et le stock affichés sur le site. Le club doit donc reprendre son stock de l'une des deux façons suivantes.

**Option A : le Google Sheet dans le Drive du club** (le plus simple, rien à développer)
1. Recopier le tableau dans le Google Drive du club, avec les mêmes noms d'onglets (`Raquettes padel`, `Chaussures`) et les mêmes en-têtes de colonnes.
2. Le partager en « Toute personne disposant du lien : Lecteur ».
3. Recopier aussi les **photos** liées dans la colonne `photo` dans le Drive du club, et mettre à jour les liens.
4. Renseigner l'identifiant du nouveau tableau (la partie entre `/d/` et `/edit` dans son adresse) à deux endroits : la variable GitHub `PROSHOP_SHEET_ID` et `padel-config.php` chez OVH. Détail dans `docs/inventaire-google-sheet.md`.
5. Lancer une mise en ligne, puis vérifier sur le site qu'un changement de prix fait dans le nouveau tableau apparaît bien.

**Option B : connecter le stock autrement** (logiciel de caisse, autre outil de gestion, export de fichier…)
- Le site a besoin, pour chaque article : marque, désignation, quantité (et pointures pour les chaussures), prix initial et prix réduit.
- La lecture du stock se trouve à deux endroits, à adapter ensemble : `src/lib/inventaire.mjs` (au moment de la construction) et `public/api/_lib/inventaire.php` (en direct). C'est un travail pour le développeur du club, ou une demande à Claude Code.
- Solution d'attente possible : couper la lecture automatique et tenir à jour le fichier `src/data/proshop.json` par des modifications du code.

### 3. Les accès et les mots de passe

Ils sont **tous créés par le club** : compte OVH, SFTP, fichier `padel-config.php` (mot de passe « Publier », clé GitHub, plus tard clé Stripe), secrets GitHub. Anthony n'en connaît aucun : il n'y a donc rien à changer après son départ.

### 4. Dernières vérifications

- **GitHub :** Anthony ne figure plus dans les accès du dépôt, ni dans l'organisation du club.
- **Google :** le site lit le tableau du club. Anthony n'a plus d'accès en modification sur ce tableau ni sur le dossier des photos.

## 9. Décisions à prendre pendant l'appel

| Sujet | Question | Qui |
|---|---|---|
| Propriété | Quel compte GitHub et quel compte Google reçoivent le site et le Sheet ? | Direction |
| Validation | Qui relit et valide les modifications avant leur mise en ligne ? | Direction / manager |
| Stock du pro shop | Google Sheet recopié dans le Drive du club, ou stock connecté autrement (logiciel de caisse…) ? Qui s'en charge, et pour quand ? | Manager / développeur |
| Hébergement | Offre OVH, version de PHP, création de l'accès SFTP et de l'adresse de test | Développeur |
| Sécurité | Qui fait le nettoyage du WordPress (partie 7), et quand ? | Développeur |
| Fonctions | On démarre en pages seules, ou avec le pro shop et les tournois en direct (PHP) ? | Développeur / manager |
| Pro shop | Réservation par e-mail en V1 : vers quelle adresse (aujourd'hui `information@padel-horizon.com`) ? Qui traite les demandes ? | Manager |
| Contenus | Validation des points ouverts (photos, surface, école jeunes, PISTA) | Manager / direction |
| Autonomie | Abonnement Claude pour Claude Code : qui, et sur quel compte ? | Direction |
| Calendrier | Date de l'installation de test, puis date de la bascule | Tous |
| Accompagnement | Durée pendant laquelle Anthony répond aux questions après la remise | Tous |
