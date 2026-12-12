<?php
// Admin: read or save the About Us page hero
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['hero' => about_hero_get()]);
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

$welcome = $text('welcome', 50, 'Welcome text');
$pill1   = $text('pill1', 30, 'First tag');
$pill2   = $text('pill2', 30, 'Second tag');
$heading = $text('heading', 120, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');
$desc    = $text('text', 500, 'Paragraph');

$b1Text = $text('btn1_text', 30, 'Button 1 text');
$b1Url  = trim($in['btn1_url'] ?? '');
$b2Text = $text('btn2_text', 30, 'Button 2 text');
$b2Url  = trim($in['btn2_url'] ?? '');
if ($b1Text !== '' && !$linkOk($b1Url)) $bad('Button 1 link must start with /, # or https://');
if ($b2Text !== '' && !$linkOk($b2Url)) $bad('Button 2 link must start with /, # or https://');

$chips = [];
foreach (is_array($in['chips'] ?? null) ? $in['chips'] : [] as $c) {
    $c = clean_text($c);
    if ($c === '') continue;
    if (mb_strlen($c) > 30) $bad('Each highlight must be 30 characters or less');
    $chips[] = $c;
}
if (count($chips) > 4) $bad('Use 4 highlights at most');

// Pictures: only files that exist in the media library or pages folder
$pics = [];
foreach (['photo' => 'Child photo', 'rocket' => 'Floating picture'] as $k => $label) {
    $f = trim($in[$k] ?? '');
    if ($f !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $f) || !is_file(MEDIA_PATH . '/' . $f))) $bad("$label is not available");
    $pics[$k] = $f;
}
if ($pics['photo'] === '') $bad('Choose the child photo');

settings_set('about.hero', json_encode([
    'welcome' => $welcome, 'pill1' => $pill1, 'pill2' => $pill2, 'heading' => $heading, 'text' => $desc,
    'btn1_text' => $b1Text, 'btn1_url' => $b1Url, 'btn2_text' => $b2Text, 'btn2_url' => $b2Url,
    'chips' => $chips, 'photo' => $pics['photo'], 'photo_alt' => $text('photo_alt', 200, 'Photo description'), 'rocket' => $pics['rocket'],
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
