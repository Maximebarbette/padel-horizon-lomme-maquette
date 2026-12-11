// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFile, mkdir, rm } from 'node:fs/promises';
import { LOMME_PAGES } from './src/data/lomme.mjs';
import { LOMME_ACTIVE } from './src/data/lomme-reglage.mjs';
import { PROSHOP_ACTIF } from './src/data/proshop-reglage.mjs';
import { VISITE_ACTIVE } from './src/data/visite-reglage.mjs';

/** Pages et fonctions PHP du pro shop en ligne, retirées du site quand il est coupé (src/data/proshop-reglage.mjs). */
const PROSHOP_DOSSIERS = ['proshop/', 'panier/', 'publier/', 'api/proshop/', 'api/checkout/', 'api/publier/'];

/**
 * Nouvelles pages de Lille-Lomme (src/pages/lille-lomme/) : visibles sur le site de test (SITE_DE_TEST=true,
 * workflow « Vérification PR »), retirées du vrai site tant que l'interrupteur est coupé (src/data/lomme-reglage.mjs).
 */
const LOMME_EN_LIGNE = LOMME_ACTIVE || process.env.SITE_DE_TEST === 'true';

/**
 * Version OVH : le site est entièrement fabriqué à l'avance (pages statiques), puis déposé dans l'hébergement
 * OVH à côté du WordPress. Les 4 fonctions serveur sont en PHP (public/api/), et lisent les mêmes données
 * que le site : on recopie donc l'inventaire et le classeur des raquettes d'essai à côté d'elles.
 */
const donneesPhp = {
  name: 'donnees-php',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      // Visite 3D coupée (src/data/visite-reglage.mjs) : page et dossier des photos 360° retirés du site.
      if (!VISITE_ACTIVE) for (const d of ['visite-virtuelle/', 'visite/']) await rm(new URL(d, dir), { recursive: true, force: true });
      // Nouvelles pages de Lille-Lomme en préparation : retirées du vrai site (WordPress garde Lille-Lomme).
      if (!LOMME_EN_LIGNE) await rm(new URL('lille-lomme/', dir), { recursive: true, force: true });
      if (!PROSHOP_ACTIF) {
        for (const d of PROSHOP_DOSSIERS) await rm(new URL(d, dir), { recursive: true, force: true });
        return; // les données ci-dessous ne servent qu'aux fonctions PHP du pro shop
      }
      const cible = new URL('api/_lib/data/', dir);
      await mkdir(cible, { recursive: true });
      for (const f of ['proshop.json', 'raquettes-test.json']) await copyFile(new URL(`./src/data/${f}`, import.meta.url), new URL(f, cible));
    },
  },
};

export default defineConfig({
  site: 'https://padel-horizon.com',
  trailingSlash: 'always',
  output: 'static',
  // Anciennes adresses : redirections dans ovh/htaccess-bloc.txt (lu par l'hébergement OVH).
  integrations: [donneesPhp, sitemap({
    // Tant que Lille-Lomme reste sur WordPress, ses 25 pages sont dans le plan du site déclaré à Google ;
    // une fois les nouvelles pages en ligne (LOMME_ACTIVE), ce sont elles qui y figurent.
    customPages: LOMME_ACTIVE ? [] : LOMME_PAGES.map((p) => `https://padel-horizon.com${p}`),
    filter: (page) => !/\/404\/?$/.test(page) && !page.includes('/panier/') && !page.includes('/publier/')
      && (PROSHOP_ACTIF || !page.includes('/proshop/')) && (VISITE_ACTIVE || !page.includes('/visite-virtuelle/'))
      && (LOMME_ACTIVE || !page.includes('/lille-lomme/')) })],
  build: { inlineStylesheets: 'auto' },
});
