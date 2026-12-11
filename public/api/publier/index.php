<?php
/**
 * Bouton « Publier » du pro shop (page /publier/) : reconstruit le site tout de suite pour afficher les nouveaux
 * articles et les nouvelles photos du Google Sheet. Version OVH : demande à GitHub de relancer la mise en ligne
 * (fichier .github/workflows/deploy-ovh.yml), qui reconstruit le site et le redépose chez OVH.
 *
 * Réglages dans padel-config.php (voir docs/ovh.md) :
 *   PUBLISH_PASSWORD : mot de passe donné au personnel du club
 *   GITHUB_TOKEN     : clé GitHub limitée à ce dépôt, droit « Actions : lecture et écriture »
 *   GITHUB_REPO      : dépôt du site, ex. « compte-du-club/padel-horizon-site » · GITHUB_REF : branche à publier (main par défaut)
 */
declare(strict_types=1);
require_once __DIR__ . '/../_lib/commun.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') repondre(['message' => 'Méthode non autorisée.'], 405);

$attendu = reglage('PUBLISH_PASSWORD');
$cle = reglage('GITHUB_TOKEN');
$depot = reglage('GITHUB_REPO');
if ($attendu === '') repondre(['message' => 'La publication n’est pas encore configurée (mot de passe absent sur le serveur).'], 503);
if ($cle === '') repondre(['message' => 'La publication n’est pas encore configurée (clé GitHub absente).'], 503);
if ($depot === '') repondre(['message' => 'La publication n’est pas encore configurée (dépôt GitHub absent).'], 503);

$corps = json_decode((string) file_get_contents('php://input'), true);
$motDePasse = is_array($corps) && is_scalar($corps['password'] ?? null) ? (string) $corps['password'] : '';
if (!hash_equals(hash('sha256', $attendu), hash('sha256', $motDePasse))) {
    usleep(1_500_000); // ralentit les essais au hasard
    repondre(['message' => 'Mot de passe incorrect.'], 401);
}

// Limite les clics répétés : une publication toutes les 2 minutes au plus.
$PAUSE = 120;
$verrou = fichier_cache('derniere-publication');
$depuis = is_file($verrou) ? time() - (int) filemtime($verrou) : PHP_INT_MAX;
if ($depuis < $PAUSE) {
    $min = (int) ceil(($PAUSE - $depuis) / 60);
    repondre(['message' => "Une publication est déjà en cours. Réessayez dans $min minute" . ($min > 1 ? 's' : '') . '.'], 429);
}

try {
    [$code] = http("https://api.github.com/repos/$depot/actions/workflows/deploy-ovh.yml/dispatches", [
        'entetes' => ["Authorization: Bearer $cle", 'Accept: application/vnd.github+json', 'X-GitHub-Api-Version: 2022-11-28', 'Content-Type: application/json'],
        'corps' => json_encode(['ref' => reglage('GITHUB_REF', 'main')]),
    ]);
} catch (Throwable) {
    repondre(['message' => 'GitHub ne répond pas. Réessayez dans quelques minutes.'], 502);
}
if ($code < 200 || $code >= 300) repondre(['message' => "La publication a échoué (code $code). Réessayez plus tard."], 502);
@touch($verrou);
repondre(['ok' => true, 'message' => 'Publication lancée : le site sera à jour dans 3 à 5 minutes.']);
