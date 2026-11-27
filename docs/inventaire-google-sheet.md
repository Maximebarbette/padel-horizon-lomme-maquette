# Inventaire du pro shop : Google Sheet

Les prix et le stock du pro shop se gèrent dans un **Google Sheet**. Le site le recopie à chaque mise en ligne (chaque nuit, ou tout de suite avec le bouton « Publier ») et, si la fonction PHP `api/proshop/` est active, relit les prix et le stock en direct.

- **Tableau actuel** : « Inventaire pro shop Padel Horizon » (à transférer sur un compte Google du club, voir plus bas).
  `https://docs.google.com/spreadsheets/d/1_nCSHpN0MVXOKwAHqcOZhKJISdJ6Ae0g-1urpwToUAg/edit`
- **Onglets** : `Raquettes padel` et `Chaussures`. Une ligne par article ; pour les chaussures, une ligne par pointure, avec la pointure en fin de désignation (ex. « PREMURA 3 44 ½ »).
- **Colonnes lues par le site** : Marque, Désignation, Quantité, prix_initial, prix_reduit (et url_esprit pour repérer les modèles femme). Les autres colonnes sont ignorées. Ne pas renommer ces en-têtes.
- **Prix affiché** : prix_reduit, ou prix_initial si prix_reduit est vide. Le prix initial est barré quand il y a une réduction.

## Ce qui se met à jour, et quand

| Changement dans le tableau | Sur le site |
|---|---|
| Prix, réduction, quantité, pointure épuisée ou de retour | En 1 à 2 minutes si la fonction PHP `api/proshop/` est active ; sinon à la prochaine mise en ligne |
| Nouvel article (nouvelle ligne) | À la mise en ligne de la nuit, ou tout de suite avec le bouton « Publier ». Sans photo, il affiche « Photo à venir ». |
| Paiement en ligne (si activé) | Le serveur relit le tableau : prix et stock du moment, jamais plus que le stock |

Si Google est injoignable, le site garde l'inventaire de la dernière mise en ligne.

## Partage nécessaire

Le site lit le tableau sans mot de passe. Pour que ça marche, il faut que le tableau soit partagé en **« Toute personne disposant du lien : Lecteur »** (bouton Partager, puis Accès général). Les prix et les stocks étant déjà affichés sur le site, ce partage en lecture ne dévoile rien de plus, à part les colonnes SKU et liens.

## Passer au tableau du club

1. Copier les deux onglets dans le Google Sheet du club, avec les mêmes noms d'onglets et d'en-têtes.
2. Le partager en « Toute personne disposant du lien : Lecteur ».
3. Récupérer l'identifiant du tableau : la partie entre `/d/` et `/edit` dans son adresse.
4. L'enregistrer à deux endroits : variable GitHub `PROSHOP_SHEET_ID` (Settings → Secrets and variables → Actions → Variables) pour la construction du site, et `'PROSHOP_SHEET_ID' => '…'` dans `padel-config.php` chez OVH pour la lecture en direct. On peut aussi simplement remplacer la valeur par défaut dans `src/lib/inventaire.mjs` et `public/api/_lib/inventaire.php`.
5. Lancer une mise en ligne.

Ensuite, seul le tableau du club compte : l'ancien peut être supprimé.

## Commandes utiles (développeur)

- `npm run proshop` : recopie le tableau dans `src/data/proshop.json` (fait aussi automatiquement avant chaque build).
- `python3 scripts/import-inventaire.py Inventaire.xlsx` : import depuis un fichier Excel, en secours.

## Publier tout de suite (sans attendre la nuit)

- Les changements de **prix et de stock** s'affichent seuls en environ 1 minute si la fonction PHP `api/proshop/` est active, sinon à la prochaine mise en ligne.
- Les **nouveaux articles** et les **nouvelles photos** (colonne `photo`, lien Google Drive partagé
  « toute personne disposant du lien », dossier Drive « Padel Horizon › Photos pro shop ») apparaissent à la
  reconstruction du site : chaque nuit vers 4 h, ou tout de suite avec la page **/publier/** :
  mot de passe du personnel → « Publier les nouveautés » → site à jour en 3 à 5 minutes.
- Le mot de passe est `PUBLISH_PASSWORD` dans `padel-config.php` chez OVH (avec `GITHUB_TOKEN` et `GITHUB_REPO`).
  Pour le changer : modifier ce fichier, c'est immédiat.
- Dans les onglets Raquettes padel et Chaussures, la **ligne 1** est un bandeau rouge « 🚀 PUBLIER SUR LE SITE »
  (A1:J1 fusionnées) qui ouvre cette page. Les **en-têtes sont en ligne 2** et les données forment un
  **tableau Google Sheets** (« Raquettes », « Chaussures ») : tri et filtres par les flèches des en-têtes.
  Le site lit les en-têtes en ligne 2 (ou en ligne 1 si le bandeau est supprimé) : ne pas renommer les colonnes.
