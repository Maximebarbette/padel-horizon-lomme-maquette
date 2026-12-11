# padel-horizon-lomme-maquette

Maquette du site Padel Horizon Lomme, à partir de la branche `main` de MaragaTech/padel-horizon-site.

---

# Site Padel Horizon (Sucy-en-Brie)

Site du centre multiraquettes Padel Horizon de Sucy-en-Brie (94), publié sur [padel-horizon.com](https://padel-horizon.com).

- **Pour comprendre le projet :** [docs/passation.md](docs/passation.md) (fonctionnel, technique, sécurité, modifications avec Claude Code).
- **Pour l'installer sur l'hébergement OVH :** [docs/ovh.md](docs/ovh.md).
- **Pour modifier le site avec Claude Code :** [CLAUDE.md](CLAUDE.md) donne à Claude les règles et l'emplacement de chaque contenu.

## Démarrer (développeur)

Node.js 22 requis.

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # génère dist/ (recopie d'abord les tournois Padel Kompet et l'inventaire du Google Sheet)
npm run proshop  # recopie seulement l'inventaire du Google Sheet
npm run tournois # recopie seulement la liste des tournois Padel Kompet
```

## Arborescence

```
src/
  data/club.ts          ← infos du club : horaires, tarifs, formules, liens, menu, offre du moment
  data/                 ← actualités, tournois, visite 3D, inventaire, pages de Lille-Lomme
  pages/                ← une page = un fichier (mêmes adresses que l'ancien site)
  components/, layouts/ ← en-tête, pied de page, catalogue du pro shop, calendrier…
  assets/               ← photos et logos (optimisés au build)
  styles/global.css     ← couleurs, typographie, boutons
public/
  api/                  ← fonctions PHP (pro shop, tournois, « Publier », paiement)
  .htaccess             ← en-têtes de sécurité et cache du dossier « nouveau-site »
ovh/
  htaccess-bloc.txt     ← bloc à coller en haut du .htaccess de l'hébergement
  padel-config.exemple.php ← modèle des réglages secrets (à copier hors du dossier web)
scripts/                ← recopie de l'inventaire et des tournois avant chaque build
.github/workflows/deploy-ovh.yml ← construction et dépôt automatique chez OVH
docs/                   ← documentation
```
