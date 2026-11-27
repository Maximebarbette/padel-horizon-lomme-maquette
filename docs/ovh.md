# Installation sur l'hébergement OVH

Le nouveau site s'installe **dans l'hébergement OVH actuel du club**, à côté du WordPress, sans changer d'hébergeur, de nom de domaine, de DNS ni d'e-mails.

## Le principe

```
Visiteur → padel-horizon.com (OVH, comme aujourd'hui)
              │
              ├─ page du nouveau site ?  → dossier « nouveau-site/ » (pages toutes prêtes + 4 fonctions PHP)
              └─ sinon                    → WordPress, comme aujourd'hui (Lille-Lomme, administration, fichiers WordPress)
```

- Le nouveau site est rangé dans un **dossier à part**, `nouveau-site/`, dans le dossier web de l'hébergement. Aucun fichier de WordPress n'est remplacé.
- Un **bloc de quelques lignes**, collé une fois en haut du fichier `.htaccess` de l'hébergement (`ovh/htaccess-bloc.txt`), affiche ce dossier aux adresses habituelles (`/padel/`, `/proshop/`…). Ce qu'il ne contient pas (les 25 pages de Lomme, `/wp-admin/`, `/wp-content/`, la carte du Rest'Horizon…) reste servi par WordPress, **exactement comme aujourd'hui**.
- Le même bloc redirige `www.padel-horizon.com` et `http://` vers `https://padel-horizon.com`, ainsi que les anciennes adresses disparues.
- **Retour arrière :** supprimer ce bloc. WordPress reprend tout, immédiatement.
- **Annuaire DNS, e-mails, DNSSEC : rien ne change.**

## Fichiers utiles

| Fichier | Rôle |
|---|---|
| `.github/workflows/deploy-ovh.yml` | Construction du site par GitHub, puis dépôt chez OVH par SFTP (ou FTP) |
| `ovh/htaccess-bloc.txt` | Bloc à coller en haut du `.htaccess` de l'hébergement |
| `ovh/padel-config.exemple.php` | Modèle du fichier de réglages secrets |
| `public/.htaccess` | En-têtes de sécurité et cache du dossier `nouveau-site/` |
| `public/api/proshop/index.php` | Prix et stock en direct (Google Sheet, cache 45 s) |
| `public/api/tournois/index.php` | Liste Padel Kompet (cache 1 h) |
| `public/api/publier/index.php` | Bouton « Publier » (mot de passe, relance la mise en ligne GitHub) |
| `public/api/checkout/index.php` | Paiement Stripe (coupé en version 1) |
| `public/api/_lib/` | Outils communs, lecture du Google Sheet, cache ; **interdit d'accès depuis le web** |

## Tests déjà faits (simulation Apache + PHP 8.3 + faux WordPress)

- Pages du nouveau site servies aux bonnes adresses, `/padel` → `/padel/`.
- Pages de Lomme, `/wp-admin/`, `/wp-content/…` et adresses inconnues : servies par WordPress comme avant, y compris son cache WP Rocket. Un ancien cache WP Rocket d'une page de Sucy ne masque pas la nouvelle page.
- Redirections des anciennes pages, de `/wp-sitemap.xml`, et de `/nouveau-site/…` vers l'adresse normale.
- `api/_lib/` (code, données, cache) : accès refusé (403).
- Lecture du Google Sheet : résultat PHP identique à la version utilisée au build.
- Site sans fonctions PHP : pages, pro shop et calendrier des tournois s'affichent avec les données de la dernière mise en ligne.

**Pas encore testé** (il faut l'hébergement du club) : la valeur de `DOCUMENT_ROOT` chez OVH, le dépôt SFTP, l'offre et la version de PHP, le comportement du vrai WP Rocket.

## À réunir avant de commencer

1. **L'offre d'hébergement OVH** (Perso, Pro, Performance…) et sa **version de PHP** (8.1 ou plus ; extensions curl et mbstring, intl conseillée). Seulement nécessaire si les fonctions PHP sont utilisées.
2. **Un accès SFTP** (ou FTP selon l'offre). Si l'offre le permet, un utilisateur dédié, limité au dossier du nouveau site.
3. **Une sauvegarde** du WordPress (fichiers et base) et une copie du fichier `www/.htaccess`.

## A. Essai sans risque, sur une adresse de test

1. OVH → Hébergement → **Multisite** : ajouter `test.padel-horizon.com`, dossier `test-nouveau-site`, avec le certificat SSL. Une ligne DNS est ajoutée pour ce sous-domaine ; rien d'autre ne change.
2. Déposer `ovh/htaccess-bloc.txt` sous le nom `.htaccess` dans le dossier `test-nouveau-site`.
3. Copier `ovh/padel-config.exemple.php` sous le nom `padel-config.php` **à la racine de l'hébergement** (à côté de `www`, pas dedans) et le remplir. Si l'hébergement refuse de lire la racine, le mettre dans `www`.
4. GitHub → dépôt du site → Settings → Secrets and variables → Actions :
   - **Secrets** : `OVH_FTP_HOST`, `OVH_FTP_USER`, `OVH_FTP_PASSWORD` ;
   - **Variables** : `OVH_FTP_DIR` = `test-nouveau-site/nouveau-site`, `OVH_FTP_PROTOCOL` = `sftp` (ou `ftp`), `PUBLIC_INDEXABLE` = `false`.
5. Lancer « Mise en ligne OVH » (onglet Actions → Run workflow), ou valider une modification sur `main`.
6. Vérifier sur `https://test.padel-horizon.com` : pages, liens de réservation, calendrier, pro shop (e-mails de réservation), et `/publier/` si le bouton est configuré. Si les pages ne s'affichent pas, c'est sans doute `DOCUMENT_ROOT` : vérifier que le bloc et le dossier `nouveau-site` sont bien dans le dossier de ce multisite.

## B. Bascule (un mardi ou mercredi matin, hors ouverture d'inscriptions de tournoi)

1. **Sauvegarder** le WordPress (fichiers et base) et le fichier `www/.htaccess`.
2. Variables GitHub : `OVH_FTP_DIR` = `www/nouveau-site`, `PUBLIC_INDEXABLE` = `true`, puis lancer la mise en ligne. Sécurités : le dépôt dans `www` est refusé tant que `PUBLIC_INDEXABLE` n'est pas `true`, et le dépôt ne peut se faire que dans un dossier `nouveau-site`.
3. Coller `ovh/htaccess-bloc.txt` **tout en haut** de `www/.htaccess`, avant `# BEGIN WP Rocket`.
4. Vider le cache WP Rocket.
5. Vérifier : nouveau site sur `https://padel-horizon.com` et `https://www.padel-horizon.com`, pages de Lomme identiques (formulaires compris), `/wp-admin/`, anciennes adresses redirigées, `http://` redirigé, un e-mail envoyé et reçu.
6. Mettre à jour le lien « Publier » du Google Sheet si besoin (`https://padel-horizon.com/publier/`).
7. Google Search Console : déclarer `https://padel-horizon.com/sitemap-index.xml`.

## C. Retour arrière

Supprimer le bloc (de `# BEGIN Nouveau site Padel Horizon` à `# END Nouveau site Padel Horizon`) dans `www/.htaccess`. Le WordPress reprend tout immédiatement. Le dossier `nouveau-site` peut rester, il n'est plus utilisé.

## Points d'attention

- Une adresse inconnue affiche la page « introuvable » de WordPress, comme aujourd'hui.
- Les anciennes pages de Sucy restent dans l'administration WordPress mais ne sont plus affichées : prévenir le personnel.
- Si le mot de passe SFTP change chez OVH, mettre à jour le secret GitHub, sinon les mises en ligne s'arrêtent.
- La mise en ligne dépose environ 30 à 40 Mo (quelques minutes) ; « Publier » met donc 3 à 5 minutes.
- La mise à jour de la nuit et le bouton « Publier » ne fonctionnent que depuis la branche principale `main` (règle de GitHub).
