<?php
/**
 * Paiement du panier du pro shop avec Stripe Checkout (carte bancaire, Apple Pay, Google Pay).
 *
 * GET  /api/checkout/  → { enabled } : le paiement en ligne est-il configuré ?
 * POST /api/checkout/  → { url }     : adresse de la page de paiement Stripe.
 *
 * Réglage : STRIPE_SECRET_KEY dans padel-config.php (voir docs/ovh.md).
 * Les prix et les stocks sont TOUJOURS relus ici dans l'inventaire du club : le navigateur n'envoie que les
 * références et les quantités.
 */
declare(strict_types=1);
require_once __DIR__ . '/../_lib/inventaire.php';

$cle = reglage('STRIPE_SECRET_KEY');
$valide = (bool) preg_match('/^(sk|rk)_(test|live)_/', $cle);

if ($_SERVER['REQUEST_METHOD'] === 'GET' || $_SERVER['REQUEST_METHOD'] === 'HEAD') repondre(['enabled' => $valide]);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') repondre(['message' => 'Méthode non autorisée.'], 405);
if (!$valide) repondre(['message' => 'Le paiement en ligne n’est pas encore activé.'], 503);

$corps = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($corps)) repondre(['message' => 'Panier illisible.'], 400);
$lignes = is_array($corps['items'] ?? null) ? array_slice(array_values($corps['items']), 0, 30) : [];
if (!$lignes) repondre(['message' => 'Votre panier est vide.'], 400);

/** « METALBONE CTRL » → « Metalbone Ctrl » (mots courts et références avec chiffres inchangés). */
function joli(string $s): string
{
    return implode(' ', array_map(fn ($w) => (mb_strlen($w) <= 2 || preg_match('/\d/', $w)) ? $w : mb_substr($w, 0, 1) . mb_strtolower(mb_substr($w, 1)), preg_split('/\s+/u', $s)));
}

function article(array $boutique, mixed $l): ?array
{
    if (!is_array($l)) return null;
    if (($l['kind'] ?? null) === 'racket') {
        foreach ($boutique['rackets'] as $r) {
            if ($r['slug'] === ($l['slug'] ?? null)) return $r['price'] !== null ? ['name' => "Raquette {$r['brand']} " . joli($r['model']), 'price' => $r['price'], 'stock' => $r['qty']] : null;
        }
    }
    if (($l['kind'] ?? null) === 'shoe') {
        foreach ($boutique['shoes'] as $s) {
            if ($s['slug'] !== ($l['slug'] ?? null)) continue;
            foreach ($s['sizes'] as $t) {
                if ($t['size'] === ($l['size'] ?? null)) return $s['price'] !== null ? ['name' => "Chaussures {$s['brand']} " . joli($s['model']) . " — pointure {$t['size']}", 'price' => $s['price'], 'stock' => $t['qty']] : null;
            }
        }
    }
    return null;
}

['shop' => $boutique] = inventaire(); // prix et stock à jour (Google Sheet)
$parametres = [];
$resume = [];
foreach ($lignes as $i => $l) {
    $p = article($boutique, $l);
    $brut = is_array($l) ? ($l['qty'] ?? null) : null;
    if (!$p) repondre(['message' => 'Un article du panier n’est plus disponible.'], 409);
    $n = (is_int($brut) || is_float($brut) || (is_string($brut) && is_numeric(trim($brut)))) ? (float) $brut : NAN;
    if (!is_finite($n) || floor($n) !== $n || $n < 1 || $n > $p['stock']) repondre(['message' => "Stock insuffisant pour « {$p['name']} »."], 409);
    $qte = (int) $n;
    $parametres[] = ["line_items[$i][quantity]", (string) $qte];
    $parametres[] = ["line_items[$i][price_data][currency]", 'eur'];
    $parametres[] = ["line_items[$i][price_data][unit_amount]", (string) arrondi($p['price'] * 100)];
    $parametres[] = ["line_items[$i][price_data][product_data][name]", $p['name']];
    $resume[] = "$qte x {$p['name']}";
}

$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
$origine = reglage('PUBLIC_SITE_URL', ($https ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? 'padel-horizon.com'));
array_push($parametres,
    ['mode', 'payment'],
    ['locale', 'fr'],
    ['success_url', "$origine/panier/merci/?session_id={CHECKOUT_SESSION_ID}"],
    ['cancel_url', "$origine/proshop/?panier=ouvert"],
    ['phone_number_collection[enabled]', 'true'],
    ['custom_text[submit][message]', 'Retrait au pro shop de Padel Horizon, 3 bis rue de Paris, 94370 Sucy-en-Brie.'],
    ['payment_intent_data[description]', 'Pro shop Padel Horizon'],
    ['metadata[commande]', mb_substr(implode(' | ', $resume), 0, 490)],
);
$formulaire = implode('&', array_map(fn ($p) => urlencode($p[0]) . '=' . urlencode($p[1]), $parametres));

try {
    [$code, , $texte] = http('https://api.stripe.com/v1/checkout/sessions', [
        'entetes' => ["Authorization: Bearer $cle", 'Content-Type: application/x-www-form-urlencoded'],
        'corps' => $formulaire,
    ]);
    $donnees = json_decode($texte, true);
    if ($code >= 200 && $code < 300 && is_string($donnees['url'] ?? null)) repondre(['url' => $donnees['url']]);
    error_log("Stripe : $code " . ($donnees['error']['message'] ?? ''));
} catch (Throwable $e) {
    error_log('Stripe injoignable : ' . $e->getMessage());
}
repondre(['message' => 'Le paiement n’a pas pu démarrer.'], 502);
