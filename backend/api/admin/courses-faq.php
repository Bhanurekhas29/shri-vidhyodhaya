<?php
// Admin: read or save the Courses FAQ (one class at a time)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('courses');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['faq' => cfaq_get()]);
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

$items = [];
foreach (is_array($in['items'] ?? null) ? $in['items'] : [] as $n => $c) {
    $no = $n + 1;
    $items[] = ['q' => $clean($c['q'] ?? '', 160, "Question $no", true), 'a' => $clean($c['a'] ?? '', 600, "Answer $no", true)];
}
if (count($items) < 1 || count($items) > 20) $bad('Keep 1 to 20 questions');

// Keep the other classes exactly as they are saved
$saved = json_decode(settings_get(['courses.faq'])['courses.faq'] ?? '', true);
$saved = is_array($saved) ? $saved : [];
$classes = is_array($saved['classes'] ?? null) ? $saved['classes'] : [];
$classes[$class] = [
    'label' => $clean($in['label'] ?? '', 40, 'Label'), 'heading' => $clean($in['heading'] ?? '', 100, 'Title', true),
    'text' => $clean($in['text'] ?? '', 200, 'Short text'), 'items' => $items,
];
settings_set('courses.faq', json_encode(['enabled' => !empty($in['enabled']), 'classes' => $classes], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
