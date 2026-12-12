<?php
// Admin: read or save the Courses "programme switcher" (heading and class tabs)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('courses');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['switcher' => cswitch_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$text = function ($v, $max, $label, $required = false) use ($bad) {
    $v = clean_text($v ?? '');
    if ($required && $v === '') $bad("$label is required");
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};

$heading = $text($in['heading'] ?? '', 80, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

// Tabs: only the four known classes, in the order sent
$tabs = [];
$seen = [];
foreach (is_array($in['tabs'] ?? null) ? $in['tabs'] : [] as $t) {
    $key = $t['key'] ?? '';
    if (!isset(COURSE_CLASSES[$key]) || isset($seen[$key])) $bad('Unknown class tab');
    $seen[$key] = true;
    $tabs[] = ['key' => $key, 'label' => $text($t['label'] ?? '', 20, 'Tab name', true), 'enabled' => !empty($t['enabled'])];
}
if (count($tabs) !== count(COURSE_CLASSES)) $bad('All four class tabs are needed');
if (!array_filter($tabs, fn($t) => $t['enabled'])) $bad('Show at least one class tab');

settings_set('courses.switcher', json_encode([
    'enabled' => !empty($in['enabled']),
    'label'   => $text($in['label'] ?? '', 40, 'Label'),
    'heading' => $heading,
    'text'    => $text($in['text'] ?? '', 260, 'Short text'),
    'tabs'    => $tabs,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
