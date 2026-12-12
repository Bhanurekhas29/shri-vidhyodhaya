<?php
// Admin: read or save the Home "About Our School" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['about' => about_get()]);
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

$heading = $clean($in['heading'] ?? '', 80, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$photo = is_array($in['photo'] ?? null) ? ($in['photo']['file'] ?? '') : ($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');

$btn_text = $clean($in['btn_text'] ?? '', 25, 'Button text');
$btn_url  = trim($in['btn_url'] ?? '');
if ($btn_url !== '' && !preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $btn_url)) $bad('Button link must start with / or https://');

settings_set('home.about', json_encode([
    'enabled'  => !empty($in['enabled']),
    'label'    => $clean($in['label'] ?? '', 40, 'Label'),
    'heading'  => $heading,
    'photo'    => $photo, 'photo_alt' => clean_text($in['photo_alt'] ?? ''), 
    'badge'    => $clean($in['badge'] ?? '', 25, 'Photo badge'),
    'text1'    => $clean($in['text1'] ?? '', 360, 'First paragraph'),
    'text2'    => $clean($in['text2'] ?? '', 360, 'Second paragraph'),
    'btn_text' => $btn_text,
    'btn_url'  => $btn_url,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
