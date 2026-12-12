<?php
// Admin: read or save the Home "Our Little Champions" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['champions' => champions_get()]);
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

$heading = $clean($in['heading'] ?? '', 90, 'Title', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Title: every * needs a closing * (they mark the coloured words)');

$btn_url = trim($in['btn_url'] ?? '');
if ($btn_url !== '' && !preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $btn_url)) $bad('Button link must start with / or https://');

$items = [];
foreach (is_array($in['items'] ?? null) ? $in['items'] : [] as $n => $c) {
    $no = $n + 1;
    if (!in_array($c['icon'] ?? '', CHAMP_ICONS, true)) $bad("Photo $no: choose an icon");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo === '') $bad("Photo $no: choose a photo");
    if (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo)) $bad("Photo $no: the photo is not available");
    $items[] = ['icon' => $c['icon'], 'photo' => $photo, 'alt' => clean_text($c['alt'] ?? ''), 'caption' => $clean($c['caption'] ?? '', 30, "Photo $no caption", true)];
}
if (count($items) > 8) $bad('Keep 8 photos at most');

settings_set('home.champions', json_encode([
    'enabled'  => !empty($in['enabled']),
    'label'    => $clean($in['label'] ?? '', 40, 'Label'),
    'heading'  => $heading,
    'text'     => $clean($in['text'] ?? '', 260, 'Short text'),
    'btn_text' => $clean($in['btn_text'] ?? '', 25, 'Button text'),
    'btn_url'  => $btn_url,
    'items'    => $items,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
