<?php
// Admin: copy one Courses section from one class to another (replaces the target class's version)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('courses');
require_method('POST');

$in = get_input();
$section = $in['section'] ?? '';
$from = $in['from'] ?? '';
$to = $in['to'] ?? '';
if (!isset(COURSE_READERS[$section]) || !isset(COURSE_CLASSES[$from]) || !isset(COURSE_CLASSES[$to]) || $from === $to) {
    respond(['success' => false, 'message' => 'Choose two different classes'], 400);
}

// Merged defaults and saved values, with plain file names for photos
$cfg = (COURSE_READERS[$section])(false);
if (empty($cfg['classes'][$from]['heading'])) respond(['success' => false, 'message' => COURSE_CLASSES[$from] . ' has nothing in this section to copy'], 400);
$cfg['classes'][$to] = $cfg['classes'][$from];
settings_set('courses.' . $section, json_encode(['enabled' => !empty($cfg['enabled']), 'classes' => $cfg['classes']], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
