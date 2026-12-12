<?php
// Admin: read or save the Courses "Developmental Milestones" section (one class at a time)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('courses');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['milestones' => cmil_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$class = $in['class'] ?? '';
if (!isset(COURSE_CLASSES[$class])) $bad('Unknown class');

$clean = function ($v, $max, $label, $required = false) use ($bad) {
    $v = clean_text($v ?? '');
    if ($required && $v === '') $bad("$label is required");
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};

$heading = $clean($in['heading'] ?? '', 80, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$cards = [];
foreach (is_array($in['cards'] ?? null) ? $in['cards'] : [] as $n => $c) {
    $no = $n + 1;
    if (!is_array($c)) $bad("Card $no is not valid");
    $cards[] = [
        'title' => $clean($c['title'] ?? '', 40, "Card $no title", true),
        'text'  => $clean($c['text'] ?? '', 160, "Card $no text"),
    ];
}
if (count($cards) < 2 || count($cards) > 5) $bad('Use 2 to 5 cards');

$values = [];
foreach (is_array($in['values'] ?? null) ? $in['values'] : [] as $n => $v) {
    $no = $n + 1;
    if (!is_array($v)) $bad("Badge $no is not valid");
    if (!in_array($v['icon'] ?? '', COURSE_ICONS, true)) $bad("Badge $no: choose an icon");
    $values[] = ['icon' => $v['icon'], 'label' => $clean($v['label'] ?? '', 20, "Badge $no label", true)];
}
if (count($values) > 4) $bad('Use up to 4 round badges');

$photo = trim($in['photo'] ?? '');
if ($photo === '') $bad('Choose a photo');
if (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo)) $bad('The photo is not available');
if (!in_array($in['badge_icon'] ?? '', COURSE_ICONS, true)) $bad('Choose an icon for the photo badge');

// Keep the other classes exactly as they are saved
$saved = json_decode(settings_get(['courses.milestones'])['courses.milestones'] ?? '', true);
$saved = is_array($saved) ? $saved : [];
$classes = is_array($saved['classes'] ?? null) ? $saved['classes'] : [];
$classes[$class] = [
    'pill' => $clean($in['pill'] ?? '', 40, 'Label'), 'heading' => $heading,
    'text' => $clean($in['text'] ?? '', 300, 'Paragraph'), 'cards' => $cards, 'photo' => $photo, 'photo_alt' => $clean($in['photo_alt'] ?? '', 200, 'Photo description'),
    'badge_icon' => $in['badge_icon'], 'badge_title' => $clean($in['badge_title'] ?? '', 40, 'Badge title'), 'badge_text' => $clean($in['badge_text'] ?? '', 80, 'Badge text'),
    'values' => $values,
];
settings_set('courses.milestones', json_encode(['enabled' => !empty($in['enabled']), 'classes' => $classes], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
