<?php
// Admin: read or save the Courses "class hero" (one class at a time)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('courses');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['hero' => chero_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$class = $in['class'] ?? '';
if (!isset(COURSE_CLASSES[$class])) $bad('Unknown class');

$text = function ($v, $max, $label, $required = false) use ($bad) {
    $v = clean_text($v ?? '');
    if ($required && $v === '') $bad("$label is required");
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};
$linkOk = fn($u) => (bool)preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $u);

$heading = $text($in['heading'] ?? '', 80, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the pink words)');

$b1Text = $text($in['btn1_text'] ?? '', 40, 'Button 1 text');
$b1Url  = trim($in['btn1_url'] ?? '');
$b2Text = $text($in['btn2_text'] ?? '', 40, 'Button 2 text');
$b2Url  = trim($in['btn2_url'] ?? '');
if ($b1Text !== '' && !$linkOk($b1Url)) $bad('Button 1 link must start with /, # or https://');
if ($b2Text !== '' && !$linkOk($b2Url)) $bad('Button 2 link must start with /, # or https://');

// Feature cards: up to 3, an icon from the list and a short text
$features = [];
foreach (is_array($in['features'] ?? null) ? $in['features'] : [] as $i => $f) {
    $t = $text($f['text'] ?? '', 40, 'Feature ' . ($i + 1) . ' text');
    if ($t === '') continue;
    if (!in_array($f['icon'] ?? '', COURSE_ICONS, true)) $bad('Feature ' . ($i + 1) . ': choose an icon');
    $features[] = ['icon' => $f['icon'], 'text' => $t];
}
if (count($features) > 3) $bad('Use 3 feature cards at most');

$photo = trim($in['photo'] ?? '');
if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad('The photo is not available');
if ($photo === '') $bad('Choose a photo');

// Keep the other classes exactly as they are saved
$saved = json_decode(settings_get(['courses.hero'])['courses.hero'] ?? '', true);
$saved = is_array($saved) ? $saved : [];
$classes = is_array($saved['classes'] ?? null) ? $saved['classes'] : [];
$classes[$class] = [
    'pill' => $text($in['pill'] ?? '', 40, 'Label'), 'heading' => $heading,
    'tagline' => $text($in['tagline'] ?? '', 70, 'Tagline'), 'text' => $text($in['text'] ?? '', 420, 'Paragraph'),
    'btn1_text' => $b1Text, 'btn1_url' => $b1Url, 'btn2_text' => $b2Text, 'btn2_url' => $b2Url,
    'features' => $features, 'photo' => $photo, 'photo_alt' => $text($in['photo_alt'] ?? '', 200, 'Photo description'),
    'age_badge' => $text($in['age_badge'] ?? '', 30, 'Age badge'), 'open_badge' => $text($in['open_badge'] ?? '', 40, 'Admissions badge'),
];
settings_set('courses.hero', json_encode(['enabled' => !empty($in['enabled']), 'classes' => $classes], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
