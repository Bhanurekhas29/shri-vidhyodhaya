<?php
// Admin: read or save the About Us "How We Help Children Grow" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['grow' => grow_get()]);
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
    if (!is_array($c)) $bad("Card $no is not valid");
    if (!in_array($c['theme'] ?? '', GROW_THEMES, true)) $bad("Card $no: choose a colour");
    if (!in_array($c['icon'] ?? '', GROW_ICONS, true)) $bad("Card $no: choose an icon");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Card $no: the photo is not available");
    $btn = $clean($c['btn_text'] ?? '', 30, "Card $no button text");
    $url = trim($c['url'] ?? '');
    if ($btn !== '' && !$linkOk($url)) $bad("Card $no: link must start with /, # or https://");
    $cards[] = [
        'theme' => $c['theme'], 'icon' => $c['icon'], 'photo' => $photo, 'alt' => $clean($c['alt'] ?? '', 200, 'Photo description'), 'aria' => $clean($c['aria'] ?? '', 120, 'Button description'), 'btn_text' => $btn, 'url' => $url,
        'title' => $clean($c['title'] ?? '', 40, "Card $no title", true),
        'text'  => $clean($c['text'] ?? '', 200, "Card $no text"),
    ];
}
if (count($cards) < 3 || count($cards) > 9) $bad('Use 3 to 9 cards');

settings_set('about.grow', json_encode([
    'enabled' => !empty($in['enabled']),
    'label'   => $clean($in['label'] ?? '', 40, 'Label'),
    'heading' => $clean($in['heading'] ?? '', 70, 'Heading', true),
    'text'    => $clean($in['text'] ?? '', 260, 'Short text'),
    'cards'   => $cards,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
