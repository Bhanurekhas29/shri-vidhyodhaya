<?php
// Admin: read or save the Home "Admissions Open" banner
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['admission' => admission_get()]);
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
$linkOk = fn($u) => (bool)preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $u);

$heading = $clean($in['heading'] ?? '', 80, 'Title', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Title: every * needs a closing * (they mark the yellow words)');

$features = [];
foreach (is_array($in['features'] ?? null) ? $in['features'] : [] as $n => $t) {
    $t = $clean($t, 40, 'Tick line ' . ($n + 1));
    if ($t !== '') $features[] = $t;
}
if (count($features) > 6) $bad('Keep 6 tick lines at most');

$btn = [];
foreach ([1, 2] as $k) {
    $url = trim($in["btn{$k}_url"] ?? '');
    if ($url !== '' && !$linkOk($url)) $bad("Button $k link must start with / or https://");
    $btn["btn{$k}_text"] = $clean($in["btn{$k}_text"] ?? '', 25, "Button $k text");
    $btn["btn{$k}_url"]  = $url;
}

$photo = is_array($in['photo'] ?? null) ? ($in['photo']['file'] ?? '') : ($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');

settings_set('home.admission', json_encode([
    'enabled'    => !empty($in['enabled']),
    'label'      => $clean($in['label'] ?? '', 30, 'Label'),
    'heading'    => $heading,
    'text'       => $clean($in['text'] ?? '', 220, 'Short text'),
    'features'   => $features,
    'photo'      => $photo, 'photo_alt' => clean_text($in['photo_alt'] ?? ''), 
    'float_tag'  => $clean($in['float_tag'] ?? '', 30, 'Tag on the photo'),
    'bottom_tag' => $clean($in['bottom_tag'] ?? '', 40, 'Tag under the photo'),
] + $btn, JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
