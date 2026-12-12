<?php
// Admin: read or save the About Us "Our Story" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['story' => story_get()]);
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

$enabled = !empty($in['enabled']);
$label   = $text('label', 30, 'Label');
$heading = $text('heading', 80, 'Heading', true);
$tagline = $text('tagline', 100, 'Tagline');
$bLabel  = $text('badge_label', 30, 'Badge title');
$bText   = $text('badge_text', 40, 'Badge text');

$paras = [];
foreach (is_array($in['paragraphs'] ?? null) ? $in['paragraphs'] : [] as $p) {
    $p = clean_text($p);
    if ($p === '') continue;
    if (mb_strlen($p) > 450) $bad('Each paragraph must be 450 characters or less');
    $paras[] = $p;
}
if (count($paras) < 1 || count($paras) > 4) $bad('Add 1 to 4 paragraphs');

$photo = trim($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');
if ($photo === '') $bad('Choose a photo');

settings_set('about.story', json_encode([
    'enabled' => $enabled, 'label' => $label, 'heading' => $heading, 'tagline' => $tagline,
    'paragraphs' => $paras, 'photo' => $photo, 'photo_alt' => $text('photo_alt', 200, 'Photo description'), 'badge_label' => $bLabel, 'badge_text' => $bText,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
