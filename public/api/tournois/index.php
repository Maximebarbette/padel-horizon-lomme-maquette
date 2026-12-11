<?php
/**
 * GET /api/tournois/ : liste à jour des tournois Padel Horizon sur Padel Kompet (club 606), pour le calendrier.
 * Gardée 1 h en cache : Padel Kompet n'est interrogé qu'une fois par heure au plus.
 */
declare(strict_types=1);
require_once __DIR__ . '/../_lib/commun.php';

$liste = lire_cache('tournois', 3600);
if (!is_array($liste)) {
    try {
        $tous = [];
        $url = 'https://api.padelkompet.com/api/tournaments?club=606&page=1&page_size=50';
        for ($i = 0; $url && $i < 10; $i++) {
            [$code, , $texte] = http($url, ['entetes' => ['Accept: application/json']]);
            if ($code < 200 || $code >= 300) throw new RuntimeException("HTTP $code");
            $page = json_decode($texte, true);
            if (!is_array($page) || !is_array($page['results'] ?? null)) throw new RuntimeException('réponse illisible');
            array_push($tous, ...$page['results']);
            $url = is_string($page['next'] ?? null) ? $page['next'] : null;
        }
        $liste = array_map(fn ($t) => [
            'id' => $t['id'] ?? null,
            'date' => $t['date'] ?? null,
            'time' => is_string($t['time'] ?? null) ? substr($t['time'], 0, 5) : null,
            'type' => $t['type_name'] ?? null,
            'category' => $t['category'] ?? null,
            'age' => $t['age_category_name'] ?? $t['age_category'] ?? null,
            'name' => ($t['custom_name'] ?? '') ?: ($t['tournament_name'] ?? null),
        ], $tous);
        ecrire_cache('tournois', $liste);
    } catch (Throwable $e) {
        repondre(['error' => $e->getMessage()], 502);
    }
}
repondre($liste, 200, 'public, max-age=300');
