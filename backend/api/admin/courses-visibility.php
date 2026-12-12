<?php
// Admin: show or hide one Courses section for one class (the other classes are not touched)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('courses');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['hidden' => chidden_get()]);
}

require_method('POST');
$in = get_input();
$class = $in['class'] ?? '';
$section = $in['section'] ?? '';
if (!isset(COURSE_CLASSES[$class]) || !isset(COURSE_SECTIONS[$section])) respond(['success' => false, 'message' => 'Unknown class or section'], 400);

$hidden = chidden_get();
$list = array_values(array_diff($hidden[$class], [$section]));
if (!empty($in['hidden'])) $list[] = $section;
$hidden[$class] = $list;
settings_set('courses.hidden', json_encode($hidden, JSON_UNESCAPED_UNICODE));
respond(['success' => true, 'hidden' => $hidden]);
