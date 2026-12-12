<?php
// Admin: read or save the Home "Our Advantages" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['advantages' => advantages_get(), 'colors' => ADV_COLORS, 'icons' => ADV_ICONS]);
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
$linkOk = fn($u) => (bool)preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $u);

$heading = $clean($in['heading'] ?? '', 100, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$cards = [];
foreach (is_array($in['cards'] ?? null) ? $in['cards'] : [] as $n => $c) {
    $no = $n + 1;
    $color = $c['color'] ?? '';
    $icon  = $c['icon'] ?? '';
    if (!in_array($color, ADV_COLORS, true)) $bad("Card $no: choose a colour");
    if (!in_array($icon, ADV_ICONS, true)) $bad("Card $no: choose an icon");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Card $no: the photo is not available");
    $url = trim($c['url'] ?? '');
    if ($url !== '' && !$linkOk($url)) $bad("Card $no: link must start with / or https://");
    $cards[] = [
        'color' => $color, 'icon' => $icon, 'photo' => $photo, 'alt' => clean_text($c['alt'] ?? ''), 'aria' => clean_text($c['aria'] ?? ''), 
        'title' => $clean($c['title'] ?? '', 30, "Card $no title", true),
        'text'  => $clean($c['text'] ?? '', 160, "Card $no text"),
        'url'   => $url,
    ];
}
if (count($cards) < 3 || count($cards) > 8) $bad('Keep 3 to 8 cards');

settings_set('home.advantages', json_encode([
    'enabled'  => !empty($in['enabled']),
    'label'    => $clean($in['label'] ?? '', 40, 'Label'),
    'heading'  => $heading,
    'subtitle' => $clean($in['subtitle'] ?? '', 200, 'Subtitle'),
    'btn_text' => $clean($in['btn_text'] ?? '', 20, 'Button text'),
    'cards'    => $cards,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
