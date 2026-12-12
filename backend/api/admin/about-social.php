<?php
// Admin: read or save the About Us "Campus Stories & Social" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['social' => social_get()]);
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

$heading = $text('heading', 100, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$b1Text = $text('btn1_text', 30, 'Button 1 text');
$b1Url  = trim($in['btn1_url'] ?? '');
$b2Text = $text('btn2_text', 30, 'Button 2 text');
$b2Url  = trim($in['btn2_url'] ?? '');
if ($b1Text !== '' && !$linkOk($b1Url)) $bad('Button 1 link must start with /, # or https://');
if ($b2Text !== '' && !$linkOk($b2Url)) $bad('Button 2 link must start with /, # or https://');

$reel = trim($in['reel_url'] ?? '');
if ($reel !== '' && !preg_match('~^https://[^\s<>"]+$~', $reel)) $bad('The reel link must start with https://');

// Hashtags: letters, numbers and underscore only, no # sign
$tags = [];
foreach (is_array($in['hashtags'] ?? null) ? $in['hashtags'] : [] as $t) {
    $t = ltrim(clean_text($t), '#');
    if ($t === '') continue;
    if (!preg_match('~^[\p{L}\p{N}_]{1,30}$~u', $t)) $bad('Hashtags can only use letters, numbers and _ (30 characters at most)');
    $tags[] = $t;
}
if (count($tags) > 6) $bad('Use 6 hashtags at most');

$photo = trim($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');
if ($photo === '') $bad('Choose a photo');

settings_set('about.social', json_encode([
    'enabled'   => !empty($in['enabled']),
    'label'     => $text('label', 40, 'Label'),
    'heading'   => $heading,
    'text'      => $text('text', 260, 'Short text'),
    'hashtags'  => $tags,
    'btn1_text' => $b1Text, 'btn1_url' => $b1Url, 'btn2_text' => $b2Text, 'btn2_url' => $b2Url,
    'handle'    => $text('handle', 40, 'Instagram name'),
    'handle_note' => $text('handle_note', 80, 'Channel line'),
    'body'      => $text('body', 400, 'Description'),
    'caption'   => $text('caption', 120, 'Caption'),
    'reel_url'  => $reel,
    'photo'     => $photo, 'photo_alt' => $text('photo_alt', 200, 'Photo description'),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
