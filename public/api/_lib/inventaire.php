<?php
/**
 * Inventaire du pro shop lu dans le Google Sheet du club : traduction fidèle en PHP de src/lib/inventaire.mjs
 * (mêmes règles, même résultat), pour les fonctions /api/proshop/ et /api/checkout/ de la version OVH.
 * Si le Google Sheet ne répond pas : inventaire de la dernière construction du site (data/proshop.json).
 */
declare(strict_types=1);
require_once __DIR__ . '/commun.php';

const ONGLET_RAQUETTES = 'Raquettes padel';
const ONGLET_CHAUSSURES = 'Chaussures';
const SHEET_PAR_DEFAUT = '1_nCSHpN0MVXOKwAHqcOZhKJISdJ6Ae0g-1urpwToUAg';

/** Espaces retirés comme le fait String.trim() en JavaScript (espaces insécables compris). */
function js_trim(string $s): string
{
    return (string) preg_replace('/^[\s\x{00A0}\x{FEFF}\x{2000}-\x{200A}\x{2028}\x{2029}\x{202F}\x{205F}\x{3000}]+|[\s\x{00A0}\x{FEFF}\x{2000}-\x{200A}\x{2028}\x{2029}\x{202F}\x{205F}\x{3000}]+$/u', '', $s);
}

function url_csv(string $onglet, string $id, string $plage = ''): string
{
    return "https://docs.google.com/spreadsheets/d/$id/gviz/tq?tqx=out:csv&headers=1&sheet=" . rawurlencode($onglet) . ($plage !== '' ? "&range=$plage" : '');
}

/** CSV → lignes (guillemets et retours à la ligne dans les cellules gérés). */
function lire_csv(string $texte): array
{
    $lignes = [];
    $ligne = [];
    $cellule = '';
    $entre = false;
    $n = strlen($texte);
    for ($i = 0; $i < $n; $i++) {
        $c = $texte[$i];
        if ($entre) {
            if ($c === '"' && ($texte[$i + 1] ?? '') === '"') { $cellule .= '"'; $i++; }
            elseif ($c === '"') $entre = false;
            else $cellule .= $c;
        } elseif ($c === '"') $entre = true;
        elseif ($c === ',') { $ligne[] = $cellule; $cellule = ''; }
        elseif ($c === "\n" || $c === "\r") {
            if ($c === "\r" && ($texte[$i + 1] ?? '') === "\n") $i++;
            $ligne[] = $cellule; $lignes[] = $ligne; $ligne = []; $cellule = '';
        } else $cellule .= $c;
    }
    if ($cellule !== '' || $ligne) { $ligne[] = $cellule; $lignes[] = $ligne; }
    return array_values(array_filter($lignes, fn ($r) => (bool) array_filter($r, fn ($v) => js_trim($v) !== '')));
}

/** « 1 234,50 € », « 225.9 », « 59,90 » → nombre */
function num(mixed $v): float|int|null
{
    if ($v === null) return null;
    $s = (string) preg_replace('/[\s\x{00A0}\x{202F}\x{2000}-\x{200A}\x{FEFF}€]/u', '', (string) $v);
    $p = strpos($s, ',');
    if ($p !== false) $s = substr_replace($s, '.', $p, 1); // première virgule seulement, comme en JavaScript
    if ($s === '' || !is_numeric($s)) return null;
    $n = (float) $s;
    if (!is_finite($n)) return null;
    return nombre(floor($n * 100 + 0.5) / 100);
}

function slug(string $s): string
{
    if (class_exists('Normalizer')) $s = (string) Normalizer::normalize($s, Normalizer::FORM_KD);
    else $s = (string) @iconv('UTF-8', 'ASCII//TRANSLIT', $s);
    $s = (string) preg_replace('/[\x{0300}-\x{036f}]/u', '', $s);
    $s = str_replace('+', ' plus ', mb_strtolower($s, 'UTF-8'));
    return trim((string) preg_replace('/[^a-z0-9]+/', '-', $s), '-');
}

function nom_marque(string $b): string
{
    $b = js_trim($b);
    if ($b !== mb_strtoupper($b, 'UTF-8')) return $b;
    return (string) preg_replace_callback('/(^|\s)\S/u', fn ($m) => mb_strtoupper($m[0], 'UTF-8'), mb_strtolower($b, 'UTF-8'));
}

function prix(mixed $initialBrut, mixed $reduitBrut): array
{
    $initial = num($initialBrut);
    $reduit = num($reduitBrut);
    if ($reduit && $initial && $reduit < $initial) {
        return ['price' => $reduit, 'was' => $initial, 'off' => arrondi((1 - $reduit / $initial) * 100)];
    }
    return ['price' => $initial ?? $reduit, 'was' => null, 'off' => null];
}

function a_entetes(array $lignes): bool
{
    $tete = array_map(fn ($h) => mb_strtolower(js_trim($h), 'UTF-8'), $lignes[0] ?? []);
    return in_array('marque', $tete, true) && in_array('désignation', $tete, true);
}

function enregistrements(array $lignes): array
{
    $tete = $lignes[0];
    $idx = function (string $nom) use ($tete): int {
        foreach ($tete as $i => $h) if (mb_strtolower(js_trim($h), 'UTF-8') === mb_strtolower($nom, 'UTF-8')) return $i;
        return -1;
    };
    $col = ['brand' => $idx('Marque'), 'model' => $idx('Désignation'), 'qty' => $idx('Quantité'), 'initial' => $idx('prix_initial'), 'reduced' => $idx('prix_reduit'), 'url' => $idx('url_esprit'), 'photo' => $idx('photo')];
    if ($col['brand'] < 0 || $col['model'] < 0 || $col['qty'] < 0 || $col['initial'] < 0) throw new RuntimeException('colonnes Marque, Désignation, Quantité ou prix_initial introuvables');
    $sortie = [];
    foreach (array_slice($lignes, 1) as $r) {
        $e = [
            'brand' => $r[$col['brand']] ?? '',
            'model' => js_trim($r[$col['model']] ?? ''),
            'qty' => max(0, arrondi((float) (num($r[$col['qty']] ?? null) ?? 0))),
            'initial' => $r[$col['initial']] ?? null,
            'reduced' => $col['reduced'] >= 0 ? ($r[$col['reduced']] ?? null) : '',
            'url' => $col['url'] >= 0 ? ($r[$col['url']] ?? '') : '',
            'photo' => $col['photo'] >= 0 ? js_trim($r[$col['photo']] ?? '') : '',
        ];
        if (js_trim($e['brand']) !== '' && $e['model'] !== '') $sortie[] = $e;
    }
    return $sortie;
}

const FRACTIONS = ['½' => '½', '1/2' => '½', '1/3' => '⅓', '2/3' => '⅔'];

function valeur_pointure(string $s): float
{
    return (float) $s + (['½' => 0.5, '⅓' => 0.33, '⅔' => 0.66][mb_substr($s, 2, null, 'UTF-8')] ?? 0);
}

/** Lignes des deux onglets → données du site (même forme que src/data/proshop.json). */
function construire_boutique(array $lignesRaquettes, array $lignesChaussures, array $essai): array
{
    $classeur = [];
    foreach ($essai as $t) $classeur[mb_strtolower($t['brand'], 'UTF-8') . '|' . mb_strtolower(js_trim($t['model']), 'UTF-8')] = $t;

    $raquettes = [];
    foreach (enregistrements($lignesRaquettes) as $r) {
        $marque = nom_marque($r['brand']);
        $t = $classeur[mb_strtolower($marque, 'UTF-8') . '|' . mb_strtolower($r['model'], 'UTF-8')] ?? null;
        $raquette = ['brand' => $t ? $t['brand'] : $marque, 'model' => $r['model'], 'slug' => $t ? $t['slug'] : slug("$marque {$r['model']}"), 'trial' => (bool) $t, 'qty' => $r['qty']] + prix($r['initial'], $r['reduced']);
        if ($r['photo'] !== '') $raquette['photo'] = $r['photo'];
        $raquettes[] = $raquette;
    }

    $chaussures = [];
    foreach (enregistrements($lignesChaussures) as $r) {
        $marque = nom_marque($r['brand']);
        $m = null;
        $trouve = preg_match('/\s+(\d{2})(?:\s*(½|1\/2|1\/3|2\/3))?$/u', $r['model'], $m, PREG_OFFSET_CAPTURE);
        $modele = $trouve ? js_trim(substr($r['model'], 0, $m[0][1])) : $r['model'];
        $taille = $trouve ? $m[1][0] . (isset($m[2]) && $m[2][1] >= 0 && $m[2][0] !== '' ? FRACTIONS[$m[2][0]] : '') : '';
        $cle = mb_strtolower($marque, 'UTF-8') . '|' . mb_strtolower($modele, 'UTF-8');
        if (!isset($chaussures[$cle])) {
            $genre = (str_contains((string) $r['url'], '-femme-') || preg_match('/\b(W|WOMEN|FEMME)\b/i', $modele)) ? 'Femme' : (str_contains((string) $r['url'], '-homme-') ? 'Homme' : '');
            $chaussures[$cle] = ['brand' => $marque, 'model' => $modele, 'slug' => slug("$marque $modele"), 'gender' => $genre] + prix($r['initial'], $r['reduced']) + ['sizes' => []];
        }
        $chaussures[$cle]['sizes'][] = ['size' => $taille, 'qty' => $r['qty']];
        if ($r['photo'] !== '' && !isset($chaussures[$cle]['photo'])) $chaussures[$cle]['photo'] = $r['photo'];
    }
    $listeChaussures = [];
    foreach ($chaussures as $s) {
        usort($s['sizes'], fn ($a, $b) => valeur_pointure($a['size']) <=> valeur_pointure($b['size']));
        $s['qty'] = array_sum(array_column($s['sizes'], 'qty'));
        $listeChaussures[] = $s;
    }
    return ['updated' => gmdate('Y-m-d'), 'rackets' => $raquettes, 'shoes' => $listeChaussures];
}

/** Télécharge et met en forme l'inventaire depuis le Google Sheet. */
function telecharger_boutique(array $essai, ?string $id = null): array
{
    $id ??= reglage('PROSHOP_SHEET_ID', SHEET_PAR_DEFAUT);
    // Ligne 1 = bandeau « Publier sur le site », en-têtes en ligne 2 ; sinon (ancien format) en-têtes en ligne 1.
    $lire = function (string $onglet) use ($id): array {
        foreach (['A2:Z', ''] as $plage) {
            [$code, $type, $texte] = http(url_csv($onglet, $id, $plage), ['entetes' => ['Accept: text/csv']]);
            if ($code < 200 || $code >= 300 || !str_contains($type, 'csv')) throw new RuntimeException("onglet « $onglet » illisible (HTTP $code). Le tableau est-il partagé « Toute personne disposant du lien » ?");
            $lignes = lire_csv($texte);
            if (a_entetes($lignes)) return $lignes;
        }
        throw new RuntimeException("onglet « $onglet » : en-têtes Marque / Désignation introuvables (ligne 1 ou 2)");
    };
    $boutique = construire_boutique($lire(ONGLET_RAQUETTES), $lire(ONGLET_CHAUSSURES), $essai);
    if (!$boutique['rackets'] && !$boutique['shoes']) throw new RuntimeException('inventaire vide');
    return $boutique;
}

/** Inventaire à jour (cache 45 s), sinon celui de la dernière construction du site. */
function inventaire(): array
{
    $cache = lire_cache('inventaire', 45);
    if (is_array($cache)) return $cache;
    $essai = json_decode((string) file_get_contents(__DIR__ . '/data/raquettes-test.json'), true) ?: [];
    try {
        $resultat = ['shop' => telecharger_boutique($essai), 'live' => true];
        ecrire_cache('inventaire', $resultat);
    } catch (Throwable $e) {
        error_log('Inventaire Google Sheet indisponible : ' . $e->getMessage());
        $resultat = ['shop' => json_decode((string) file_get_contents(__DIR__ . '/data/proshop.json'), true), 'live' => false];
        ecrire_cache('inventaire', $resultat, 30); // on réessaie dans 15 s
    }
    return $resultat;
}
