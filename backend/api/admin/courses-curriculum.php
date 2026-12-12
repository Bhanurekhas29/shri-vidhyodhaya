<?php
// Admin: read or save the Courses "core curriculum" (one class at a time)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('courses');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['curriculum' => ccur_get()]);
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

$heading = $clean($in['heading'] ?? '', 90, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$cards = [];
foreach (is_array($in['cards'] ?? null) ? $in['cards'] : [] as $n => $c) {
    $no = $n + 1;
    if (!is_array($c)) $bad("Card $no is not valid");
    if (!in_array($c['color'] ?? '', COURSE_COLORS, true)) $bad("Card $no: choose a colour");
    if (!in_array($c['icon'] ?? '', COURSE_ICONS, true)) $bad("Card $no: choose an icon");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Card $no: the photo is not available");
    $cards[] = [
        'color' => $c['color'], 'icon' => $c['icon'], 'photo' => $photo, 'alt' => $clean($c['alt'] ?? '', 200, 'Photo description'),
        'title' => $clean($c['title'] ?? '', 30, "Card $no title", true),
        'text'  => $clean($c['text'] ?? '', 200, "Card $no text"),
        'tag'   => $clean($c['tag'] ?? '', 25, "Card $no tag"),
    ];
}
if (count($cards) < 3 || count($cards) > 9) $bad('Use 3 to 9 cards');

// Keep the other classes exactly as they are saved
$saved = json_decode(settings_get(['courses.curriculum'])['courses.curriculum'] ?? '', true);
$saved = is_array($saved) ? $saved : [];
$classes = is_array($saved['classes'] ?? null) ? $saved['classes'] : [];
$classes[$class] = [
    'pill' => $clean($in['pill'] ?? '', 40, 'Label'), 'heading' => $heading,
    'text' => $clean($in['text'] ?? '', 320, 'Paragraph'), 'cards' => $cards,
];
settings_set('courses.curriculum', json_encode(['enabled' => !empty($in['enabled']), 'classes' => $classes], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
