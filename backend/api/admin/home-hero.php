<?php
// Admin: read or save the Home page hero (text, buttons, 3 to 5 slide images)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['hero' => hero_get()]);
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
$linkOk = fn($u) => (bool)preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $u);

$badge   = $text('badge', 40, 'Badge text');
$heading = $text('heading', 160, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');
$desc    = $text('text', 320, 'Description');
$mottoOn = !empty($in['motto_enabled']);
$mLabel  = $text('motto_label', 30, 'Motto label');
$mText   = $text('motto_text', 40, 'Motto text');
if ($mottoOn && $mText === '') $bad('Motto text is required');
$b1Text  = $text('btn1_text', 30, 'Button 1 text', true);
$b1Url   = trim($in['btn1_url'] ?? '');
if (!$linkOk($b1Url)) $bad('Button 1 link must start with / or https://');
$b2On    = !empty($in['btn2_enabled']);
$b2Text  = $text('btn2_text', 30, 'Button 2 text');
$b2Url   = trim($in['btn2_url'] ?? '');
if ($b2On) {
    if ($b2Text === '') $bad('Button 2 text is required');
    if (!$linkOk($b2Url)) $bad('Button 2 link must start with / or https://');
}
// Feature chips under the buttons (glowing icon and a short text)
$chips = [];
foreach (is_array($in['chips'] ?? null) ? $in['chips'] : [] as $n => $c) {
    $no = $n + 1;
    if (!is_array($c) || !in_array($c['icon'] ?? '', COURSE_ICONS, true)) $bad("Chip $no: choose an icon");
    $t = clean_text($c['text'] ?? '');
    if ($t === '') $bad("Chip $no text is required");
    if (mb_strlen($t) > 30) $bad("Chip $no text is too long (30 characters at most)");
    $chips[] = ['icon' => $c['icon'], 'text' => $t];
}
if (count($chips) > 4) $bad('Use 4 chips at most');

$secs = (int)($in['seconds'] ?? 5);
if ($secs < 3 || $secs > 10) $bad('Seconds per image must be 3 to 10');

// Slide images: only files that exist in the media library or pages folder
$images = [];
foreach (is_array($in['images'] ?? null) ? $in['images'] : [] as $f) {
    $f = is_array($f) ? ($f['file'] ?? '') : $f;
    if (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $f) || !is_file(MEDIA_PATH . '/' . $f)) $bad('One of the images is not available');
    if (!in_array($f, $images, true)) $images[] = $f;
}
if (count($images) < 3 || count($images) > 5) $bad('Choose 3 to 5 images for the carousel');

settings_set('home.hero', json_encode([
    'badge' => $badge, 'heading' => $heading, 'text' => $desc,
    'motto_enabled' => $mottoOn, 'motto_label' => $mLabel, 'motto_text' => $mText,
    'btn1_text' => $b1Text, 'btn1_url' => $b1Url,
    'btn2_enabled' => $b2On, 'btn2_text' => $b2Text, 'btn2_url' => $b2Url,
    'chips' => $chips, 'seconds' => $secs, 'images' => $images, 'alts' => array_map('clean_text', is_array($in['alts'] ?? null) ? $in['alts'] : []),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
