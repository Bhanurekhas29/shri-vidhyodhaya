<?php
// Admin: read or save the About Us "STEM Powered School" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['stem' => stemp_get()]);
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

$cards = [];
foreach (is_array($in['cards'] ?? null) ? $in['cards'] : [] as $n => $c) {
    $no = $n + 1;
    if (!is_array($c)) $bad("Card $no is not valid");
    if (!in_array($c['color'] ?? '', STEMP_COLORS, true)) $bad("Card $no: choose a colour");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Card $no: the photo is not available");
    $cards[] = [
        'color' => $c['color'], 'photo' => $photo, 'alt' => $clean($c['alt'] ?? '', 200, 'Photo description'),
        'tag'   => $clean($c['tag'] ?? '', 40, "Card $no tag"),
        'title' => $clean($c['title'] ?? '', 50, "Card $no title", true),
        'text'  => $clean($c['text'] ?? '', 260, "Card $no text"),
    ];
}
if (count($cards) < 2 || count($cards) > 8) $bad('Use 2 to 8 cards');

settings_set('about.stem', json_encode([
    'enabled' => !empty($in['enabled']),
    'label'   => $clean($in['label'] ?? '', 60, 'Label'),
    'heading' => $clean($in['heading'] ?? '', 80, 'Heading', true),
    'text'    => $clean($in['text'] ?? '', 300, 'Short text'),
    'cards'   => $cards,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
