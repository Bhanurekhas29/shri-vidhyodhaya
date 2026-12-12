<?php
// Admin: read or save the About Us "Admissions Open" gradient banner
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['cta' => cta_get()]);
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

$b1Text = $text('btn1_text', 30, 'Button 1 text');
$b1Url  = trim($in['btn1_url'] ?? '');
$b2Text = $text('btn2_text', 30, 'Button 2 text');
$b2Url  = trim($in['btn2_url'] ?? '');
if ($b1Text !== '' && !$linkOk($b1Url)) $bad('Button 1 link must start with /, # or https://');
if ($b2Text !== '' && !$linkOk($b2Url)) $bad('Button 2 link must start with /, # or https://');

$photo = trim($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');

settings_set('about.cta', json_encode([
    'enabled'   => !empty($in['enabled']),
    'badge'     => $text('badge', 50, 'Small badge'),
    'heading'   => $text('heading', 100, 'Heading', true),
    'text'      => $text('text', 260, 'Short text'),
    'btn1_text' => $b1Text, 'btn1_url' => $b1Url, 'btn2_text' => $b2Text, 'btn2_url' => $b2Url,
    'photo'     => $photo, 'photo_alt' => $text('photo_alt', 200, 'Photo description'),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
