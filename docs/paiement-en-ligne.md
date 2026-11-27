# Paiement en ligne du pro shop : configuration

**En version 1, le paiement en ligne est coupé** : le bouton « Réserver » du pro shop ouvre un e-mail pré-rempli et le client paie au club. Cette fiche explique comment l'activer.

Une fois activé (`paiementEnLigne: true` dans `club.proshop`, fichier `src/data/club.ts`), le panier du site (icône en haut à droite) envoie les articles à **Stripe Checkout**, une page de paiement sécurisée hébergée par Stripe. Elle accepte la **carte bancaire**, **Apple Pay** (iPhone, Mac avec Safari) et **Google Pay** (Android, Chrome). Le client paie en ligne, puis récupère ses articles au pro shop.

Tant que rien n'est configuré, le bouton **« Payer »** du panier ouvre un **parcours de démonstration** (`/panier/paiement/`) : coordonnées, Apple Pay, Google Pay, carte de test pré-remplie. Au dernier clic, il affiche « Paiement non validé », sans rien encaisser ni envoyer. Le panier propose aussi **« Envoyer ma commande par e-mail »** à information@padel-horizon.com, pour régler au club. Dès que la clé Stripe est installée, « Payer » mène directement à la vraie page de paiement Stripe et la démonstration n'est plus utilisée.

## Qui reçoit l'argent ?

L'argent arrive sur le **compte Stripe dont la clé secrète est installée sur le site**. Stripe le reverse ensuite par virement sur le compte bancaire (IBAN) renseigné dans ce compte. Il faut donc que ce soit **le compte Stripe du club**, au nom de la société qui exploite Padel Horizon (MARAGA, SIREN 804 483 808).

> Le club encaisse déjà les inscriptions aux tournois par Stripe, via Padel Kompet. Ce compte-là est rattaché à Padel Kompet. Pour le site, le plus simple est que le club ouvre (ou utilise) **son propre compte Stripe**, avec son accès au tableau de bord.

## Mise en place, étape par étape

1. **Créer le compte** sur stripe.com, au nom de la société. L'inscription est gratuite : il n'y a pas d'abonnement, Stripe prend une commission sur chaque paiement (voir la grille sur stripe.com/fr/pricing).
2. **Activer le compte** en renseignant la société (SIREN, adresse), le représentant légal et l'**IBAN** qui recevra les virements.
3. **Commencer en mode test.** Dans Stripe, ouvrir Développeurs, puis Clés API. Copier la **clé secrète de test**, qui commence par `sk_test_`.
   - Plus sûr : créer une **clé restreinte** (`rk_…`) qui n'a que le droit « Checkout Sessions : écriture ».
4. **Installer la clé chez OVH et activer le panier.**
   1. Dans `padel-config.php` (racine de l'hébergement, hors du dossier web) : `'STRIPE_SECRET_KEY' => 'la clé copiée'`.
   2. Dans `src/data/club.ts` : `paiementEnLigne: true` dans `club.proshop`, puis valider la modification sur `main` (mise en ligne automatique).
   - Ne jamais mettre la clé dans le code ni l'envoyer par e-mail ou par message.
5. **Tester.**
   1. Ajouter un article au panier, puis cliquer sur **Payer**.
   2. Payer avec la carte de test `4242 4242 4242 4242`, une date d'expiration future et n'importe quel cryptogramme.
   3. Vérifier que le paiement apparaît dans Stripe, dans Paiements (mode test).
6. **Apple Pay et Google Pay.** Dans Stripe, ouvrir Paramètres, puis Moyens de paiement, et vérifier qu'Apple Pay et Google Pay sont activés (ils le sont en général par défaut). La page de paiement étant hébergée par Stripe, aucune vérification de domaine n'est nécessaire. Les boutons s'affichent automatiquement quand l'appareil du client les permet.
7. **Notifications.**
   - Paramètres, puis E-mails clients : activer l'envoi du **reçu** au client.
   - Paramètres, puis Équipe et notifications : recevoir un e-mail à chaque **paiement réussi**, pour préparer la commande.
8. **Passer en réel.** Remplacer la clé par la **clé live** (`sk_live_…` ou `rk_live_…`) dans `padel-config.php`. C'est immédiat.

## Au quotidien

- **Voir les commandes** : dans Stripe, ouvrir Paiements. Chaque paiement contient la liste des articles, avec les pointures, et le téléphone du client.
- **Stock et prix** : ils se gèrent dans le Google Sheet de l'inventaire (voir `docs/inventaire-google-sheet.md`). Le site s'y met à jour tout seul en quelques minutes. Au paiement, le serveur relit le tableau et refuse une quantité supérieure au stock.
- **Rembourser** : depuis le paiement, dans Stripe.

## Sécurité

- **Prix** : le navigateur n'envoie que les références et les quantités. Les prix sont relus par le serveur dans l'inventaire du club (`src/data/proshop.json`), donc un visiteur ne peut pas modifier un prix.
- **Données de carte** : elles ne passent jamais par le site. Elles sont saisies uniquement chez Stripe.

## À prévoir avant d'ouvrir la vente en ligne

- **CGV de vente à distance** : retrait au club, délai de rétractation de 14 jours, remboursement, médiateur de la consommation. À faire valider par le club.
- **Mentions légales** : ajouter le service de paiement (Stripe).
- **Plus tard, si besoin** : décompte automatique du stock et e-mail de commande personnalisé. Cela passe par un « webhook » Stripe, une notification automatique envoyée au site à chaque paiement.
