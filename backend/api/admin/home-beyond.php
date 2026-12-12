<?php
// Admin: read or save the Home "Life Beyond Classrooms" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['beyond' => beyond_get()]);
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

$cards = [];
foreach (is_array($in['cards'] ?? null) ? $in['cards'] : [] as $n => $c) {
    $no = $n + 1;
    if (!in_array($c['theme'] ?? '', BEYOND_THEMES, true)) $bad("Card $no: choose a colour");
    if (!in_array($c['icon'] ?? '', BEYOND_ICONS, true)) $bad("Card $no: choose an icon");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Card $no: the photo is not available");
    $url = trim($c['url'] ?? '');
    if ($url !== '' && !$linkOk($url)) $bad("Card $no: link must start with / or https://");
    $cards[] = [
        'theme' => $c['theme'], 'icon' => $c['icon'], 'photo' => $photo, 'alt' => clean_text($c['alt'] ?? ''), 'aria' => clean_text($c['aria'] ?? ''),  'url' => $url,
        'tag'   => $clean($c['tag'] ?? '', 50, "Card $no small heading"),
        'title' => $clean($c['title'] ?? '', 30, "Card $no title", true),
        'text'  => $clean($c['text'] ?? '', 180, "Card $no text"),
    ];
}
if (count($cards) > 9) $bad('Keep 9 cards at most');

settings_set('home.beyond', json_encode([
    'enabled'  => !empty($in['enabled']),
    'label'    => $clean($in['label'] ?? '', 40, 'Label'),
    'heading'  => $clean($in['heading'] ?? '', 60, 'Title', true),
    'text'     => $clean($in['text'] ?? '', 200, 'Short text'),
    'btn_text' => $clean($in['btn_text'] ?? '', 20, 'Link text'),
    'cards'    => $cards,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
