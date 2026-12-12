<?php
// Admin: read or save the About Us "Campus Location" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['campus' => cloc_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$text = function ($key, $max, $label, $required = false) use ($in, $bad) {
    $v = clean_text($in[$key] ?? '');
    if ($required && $v === '') $bad("$label is required");
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};

$heading = $text('heading', 80, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$mapUrl = trim($in['map_url'] ?? '');
if ($mapUrl !== '' && !preg_match('~^https://[^\s<>"]+$~', $mapUrl)) $bad('The Google Maps link must start with https://');

// Google Maps "Embed a map" code: accept the whole <iframe> or just its src, keep only the https://www.google.com/maps/embed link
$embed = trim($in['map_embed'] ?? '');
if ($embed !== '') {
    if (preg_match('~src\s*=\s*(?:"([^"]+)"|\'([^\']+)\')~i', $embed, $m)) $embed = html_entity_decode($m[1] !== '' ? $m[1] : $m[2]);
    if (!preg_match('~^https://www\.google\.com/maps/embed\?[^\s<>"]+$~', $embed)) $bad('Map pin: paste the code from Google Maps > Share > Embed a map');
}

$data = [
    'enabled'     => !empty($in['enabled']),
    'label'       => $text('label', 40, 'Label'),
    'heading'     => $heading,
    'text'        => $text('text', 260, 'Short text'),
    'addr_title'  => $text('addr_title', 30, 'Address title'),
    'address'     => $text('address', 200, 'Address', true),
    'hours_title' => $text('hours_title', 30, 'Hours title'),
    'hours'       => $text('hours', 120, 'Hours'),
    'land_title'  => $text('land_title', 30, 'Landmark title'),
    'landmark'    => $text('landmark', 120, 'Landmark'),
    'hours_note'  => $text('hours_note', 120, 'Hours note'),
    'brand_name'  => $text('brand_name', 40, 'School name'),
    'brand_tag'   => $text('brand_tag', 40, 'School tagline'),
    'map_embed'   => $embed, 'map_title' => $text('map_title', 200, 'Map description'),
    'map_card_title' => $text('map_card_title', 60, 'Map card title'),
    'map_card_text'  => $text('map_card_text', 100, 'Map card text'),
    'btn_text'    => $text('btn_text', 30, 'Button text'),
    'map_url'     => $mapUrl,
    'map_query'   => $text('map_query', 200, 'Map place'),
];
settings_set('about.location', json_encode($data, JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
