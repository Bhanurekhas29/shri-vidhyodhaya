<?php
// Admin: read or save the About Us "Our Purpose" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['purpose' => purpose_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$clean = function ($v, $max, $label, $required = false) use ($bad) {
    $v = clean_text($v ?? '');
    if ($required && $v === '') $bad("$label is required");
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};

$heading = $clean($in['heading'] ?? '', 90, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$photo = is_array($in['photo'] ?? null) ? ($in['photo']['file'] ?? '') : trim($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');
if ($photo === '') $bad('Choose a photo');

$items = [];
foreach (is_array($in['items'] ?? null) ? $in['items'] : [] as $n => $c) {
    $no = $n + 1;
    if (!is_array($c)) $bad("Item $no is not valid");
    if (!in_array($c['color'] ?? '', STEMP_COLORS, true)) $bad("Item $no: choose a colour");
    if (!in_array($c['icon'] ?? '', PURP_ICONS, true)) $bad("Item $no: choose an icon");
    $items[] = [
        'color' => $c['color'], 'icon' => $c['icon'],
        'title' => $clean($c['title'] ?? '', 40, "Item $no title", true),
        'text'  => $clean($c['text'] ?? '', 220, "Item $no text"),
    ];
}
if (count($items) < 2 || count($items) > 6) $bad('Use 2 to 6 items');

settings_set('about.purpose', json_encode([
    'enabled'     => !empty($in['enabled']),
    'pill_script' => $clean($in['pill_script'] ?? '', 25, 'Italic pill text'),
    'pill'        => $clean($in['pill'] ?? '', 30, 'Pill text'),
    'heading'     => $heading,
    'text'        => $clean($in['text'] ?? '', 260, 'Paragraph'),
    'photo'       => $photo, 'photo_alt' => $clean($in['photo_alt'] ?? '', 200, 'Photo description'),
    'items'       => $items,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
