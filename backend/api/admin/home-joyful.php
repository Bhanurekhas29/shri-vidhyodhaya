<?php
// Admin: read or save the Home "Joyful Beginnings" closing section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['joyful' => joyful_get()]);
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

$heading = $clean($in['heading'] ?? '', 70, 'Title', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Title: every * needs a closing * (they mark the pink words)');

$btn_url = trim($in['btn_url'] ?? '');
if ($btn_url !== '' && !preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $btn_url)) $bad('Button link must start with / or https://');

$photo = is_array($in['photo'] ?? null) ? ($in['photo']['file'] ?? '') : ($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');

settings_set('home.joyful', json_encode([
    'enabled'    => !empty($in['enabled']),
    'label'      => $clean($in['label'] ?? '', 30, 'Label'),
    'heading'    => $heading,
    'text'       => $clean($in['text'] ?? '', 200, 'Short text'),
    'btn_text'   => $clean($in['btn_text'] ?? '', 25, 'Button text'),
    'btn_url'    => $btn_url,
    'photo'      => $photo, 'photo_alt' => clean_text($in['photo_alt'] ?? ''), 
    'show_scene' => !empty($in['show_scene']),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
