<?php
/**
 * Réglages secrets du nouveau site sur l'hébergement OVH.
 *
 * 1. Copier ce fichier sous le nom « padel-config.php » à la RACINE de l'hébergement, à côté du dossier « www »
 *    (pas dedans), avec le gestionnaire de fichiers ou le FTP d'OVH.
 * 2. Remplir les valeurs. Ce fichier ne doit JAMAIS être envoyé sur GitHub.
 */
return [
    // Mot de passe du bouton « Publier » (page /publier/), à donner au personnel du club.
    'PUBLISH_PASSWORD' => '',

    // Clé GitHub pour relancer la mise en ligne : github.com → Settings → Developer settings → Fine-grained tokens,
    // limitée au seul dépôt du site, droit « Actions : Read and write » uniquement.
    'GITHUB_TOKEN' => '',
    'GITHUB_REPO' => '', // dépôt du site, ex. « compte-du-club/padel-horizon-site »
    'GITHUB_REF' => 'main', // branche publiée par le bouton « Publier »

    // Paiement en ligne (plus tard) : clé secrète Stripe du club (commence par sk_live_ ou rk_live_).
    'STRIPE_SECRET_KEY' => '',

    // Adresse publique du site (pour les retours de paiement Stripe).
    'PUBLIC_SITE_URL' => 'https://padel-horizon.com',

    // Autre Google Sheet pour l'inventaire (facultatif).
    // 'PROSHOP_SHEET_ID' => '',
];
