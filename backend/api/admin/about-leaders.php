<?php
// Admin: read or save the About Us "Our Leadership" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['leaders' => leaders_get(), 'colors' => LEADER_COLORS]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$text = function ($src, $key, $max, $label, $required = false) use ($bad) {
    $v = clean_text($src[$key] ?? '');
    if ($required && $v === '') $bad("$label is required");
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};

$enabled = !empty($in['enabled']);
$pill    = $text($in, 'pill', 60, 'Pill text');
$estL    = $text($in, 'est_label', 20, 'Small label');
$estT    = $text($in, 'est_text', 20, 'Small label text');
$eyebrow = $text($in, 'eyebrow', 30, 'Eyebrow');
$heading = $text($in, 'heading', 60, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');
$desc    = $text($in, 'text', 220, 'Paragraph');
$chip    = $text($in, 'chip', 30, 'Chip text');

// Message keeps its paragraph breaks (blank lines), other spacing is tidied
$msg = function ($v, $label) use ($bad) {
    $v = trim(preg_replace("/[ \t]+/", ' ', preg_replace("/\n{3,}/", "\n\n", str_replace("\r", '', strip_tags((string) $v)))));
    if (mb_strlen($v) > 1800) $bad("$label is too long (1800 characters at most)");
    return $v;
};

$leaders = [];
foreach (is_array($in['leaders'] ?? null) ? $in['leaders'] : [] as $i => $l) {
    $no = $i + 1;
    if (!is_array($l)) $bad("Leader $no is not valid");
    $photo = is_array($l['photo'] ?? null) ? ($l['photo']['file'] ?? '') : trim($l['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Leader $no: the photo is not available");
    $color = $l['color'] ?? '';
    if (!in_array($color, LEADER_COLORS, true)) $bad("Leader $no: choose a colour");
    $leaders[] = [
        'name'  => $text($l, 'name', 60, "Leader $no name", true),
        'role'  => $text($l, 'role', 80, "Leader $no role"),
        'color' => $color,
        'photo' => $photo, 'alt' => $text($l, 'alt', 200, 'Photo description'),
        'message' => $msg($l['message'] ?? '', "Leader $no message"),
    ];
}
if (count($leaders) < 1 || count($leaders) > 4) $bad('Add 1 to 4 leaders');

settings_set('about.leaders', json_encode([
    'enabled' => $enabled, 'pill' => $pill, 'est_label' => $estL, 'est_text' => $estT,
    'eyebrow' => $eyebrow, 'heading' => $heading, 'text' => $desc, 'chip' => $chip, 'leaders' => $leaders,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
