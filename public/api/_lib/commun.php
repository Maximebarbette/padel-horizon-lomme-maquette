<?php
/**
 * Outils communs aux fonctions serveur du site (version OVH, PHP 8.1 ou plus).
 *
 * Réglages secrets : fichier padel-config.php rangé HORS du dossier web, à la racine de l'hébergement
 * (à côté du dossier « www »), modèle dans ovh/padel-config.exemple.php. Il n'est jamais dans GitHub.
 * open_basedir d'OVH : si la racine n'est pas lisible, le ranger dans « www » (il ne s'affiche jamais, c'est du PHP).
 */
declare(strict_types=1);

/** Réglage du fichier padel-config.php (ou variable d'environnement du même nom). */
function reglage(string $nom, string $defaut = ''): string
{
    static $config = null;
    if ($config === null) {
        $config = [];
        // Cherché dans les dossiers parents : à ranger à la racine de l'hébergement, hors du dossier web.
        $candidats = [getenv('PADEL_CONFIG') ?: ''];
        for ($d = dirname(__DIR__); $d !== dirname($d); $d = dirname($d)) $candidats[] = $d . '/padel-config.php';
        foreach ($candidats as $fichier) {
            if ($fichier !== '' && @is_file($fichier)) {
                $lu = require $fichier;
                $config = is_array($lu) ? $lu : [];
                break;
            }
        }
    }
    $valeur = $config[$nom] ?? getenv($nom);
    return is_string($valeur) && $valeur !== '' ? $valeur : $defaut;
}

/** Réponse JSON, puis fin du programme. */
function repondre(mixed $donnees, int $statut = 200, string $cache = 'no-store'): never
{
    http_response_code($statut);
    header('Content-Type: application/json');
    header('Cache-Control: ' . $cache);
    header('X-Content-Type-Options: nosniff');
    echo json_encode($donnees, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * Appel HTTP (curl). Renvoie [code, type de contenu, contenu] ; lève une exception si le service ne répond pas.
 * @param array{entetes?: string[], corps?: string} $options
 */
function http(string $url, array $options = []): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS => 5,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_USERAGENT => 'site-padel-horizon',
        CURLOPT_HTTPHEADER => $options['entetes'] ?? [],
    ]);
    if (reglage('CURL_CAINFO') !== '') curl_setopt($ch, CURLOPT_CAINFO, reglage('CURL_CAINFO'));
    if (isset($options['corps'])) {
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $options['corps']);
    }
    $contenu = curl_exec($ch);
    if ($contenu === false) {
        $erreur = curl_error($ch);
        curl_close($ch);
        throw new RuntimeException($erreur !== '' ? $erreur : 'service injoignable');
    }
    $code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $type = (string) curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
    curl_close($ch);
    return [$code, $type, (string) $contenu];
}

/** Dossier de cache (protégé par _lib/.htaccess). */
function fichier_cache(string $cle): string
{
    $dossier = __DIR__ . '/cache';
    if (!is_dir($dossier)) @mkdir($dossier, 0755, true);
    return $dossier . '/' . preg_replace('/[^a-z0-9_-]/i', '', $cle) . '.json';
}

/** Donnée gardée `$duree` secondes en cache. Le cache se lit ; `$fabrique` ne sert que s'il est périmé. */
function lire_cache(string $cle, int $duree): mixed
{
    $f = fichier_cache($cle);
    if (!is_file($f) || time() - (int) filemtime($f) >= $duree) return null;
    return json_decode((string) file_get_contents($f), true);
}

function ecrire_cache(string $cle, mixed $donnees, int $age = 0): void
{
    $f = fichier_cache($cle);
    if (@file_put_contents($f, json_encode($donnees, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), LOCK_EX) !== false && $age > 0) {
        @touch($f, time() - $age); // considéré comme déjà vieux de $age secondes
    }
}

/** Nombre au format JavaScript : 425.0 devient 425 (même JSON que la version Node). */
function nombre(float|int|null $n): float|int|null
{
    if ($n === null) return null;
    return (is_float($n) && floor($n) === $n && abs($n) < 1e15) ? (int) $n : $n;
}

/** Arrondi comme Math.round de JavaScript (moitié vers le haut). */
function arrondi(float $n): int
{
    return (int) floor($n + 0.5);
}
