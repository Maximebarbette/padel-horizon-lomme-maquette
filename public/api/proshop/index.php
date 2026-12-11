<?php
/**
 * GET /api/proshop/ : prix et stock à jour du pro shop (Google Sheet), pour le catalogue et le panier.
 * Même réponse que la version Node. Un changement dans le tableau apparaît en moins d'une minute.
 */
declare(strict_types=1);
require_once __DIR__ . '/../_lib/inventaire.php';

['shop' => $boutique, 'live' => $direct] = inventaire();
repondre([
    'live' => $direct,
    'rackets' => array_map(fn ($r) => ['slug' => $r['slug'], 'qty' => $r['qty'], 'price' => $r['price'], 'was' => $r['was'], 'off' => $r['off']], $boutique['rackets'] ?? []),
    'shoes' => array_map(fn ($s) => ['slug' => $s['slug'], 'price' => $s['price'], 'was' => $s['was'], 'off' => $s['off'], 'sizes' => $s['sizes']], $boutique['shoes'] ?? []),
], 200, 'no-cache');
