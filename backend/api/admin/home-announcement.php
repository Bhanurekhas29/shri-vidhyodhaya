<?php
// Admin: read or save the Home announcement banner
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['announcement' => announcement_get()]);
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

$enabled = !empty($in['enabled']);
$pill1   = $text('pill1', 60, 'First pill');
$pill2   = $text('pill2', 40, 'Second pill');
$heading = $text('heading', 120, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');
$tagline = $text('tagline', 160, 'Tagline');
$desc    = $text('text', 400, 'Paragraph');
$caption = $text('photo_caption', 40, 'Photo caption');

$tags = [];
foreach (is_array($in['tags'] ?? null) ? $in['tags'] : [] as $t) {
    $t = clean_text($t);
    if ($t === '') continue;
    if (mb_strlen($t) > 24) $bad('Each class tag can have 24 characters at most');
    if (!in_array($t, $tags, true)) $tags[] = $t;
}
if (count($tags) > 6) $bad('Add 6 class tags at most');

$btnText = $text('btn_text', 40, 'Button text');
$btnUrl  = trim($in['btn_url'] ?? '');
if ($btnText !== '' && !$linkOk($btnUrl)) $bad('Button link must start with / or https://');

$callOn  = !empty($in['call_enabled']);
$cLabel  = $text('call_label', 20, 'Call label');
$cPhone  = clean_text($in['call_phone'] ?? '');
if ($callOn && !preg_match('/^[0-9+\-\s()]{7,20}$/', $cPhone)) $bad('Enter a valid phone number for the call button');

$photo = is_array($in['photo'] ?? null) ? ($in['photo']['file'] ?? '') : ($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');

settings_set('home.announcement', json_encode([
    'enabled' => $enabled, 'pill1' => $pill1, 'pill2' => $pill2, 'heading' => $heading, 'tagline' => $tagline,
    'text' => $desc, 'tags' => $tags, 'btn_text' => $btnText, 'btn_url' => $btnUrl,
    'call_enabled' => $callOn, 'call_label' => $cLabel, 'call_phone' => $cPhone,
    'photo' => $photo, 'photo_alt' => clean_text($in['photo_alt'] ?? ''),  'photo_caption' => $caption,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
