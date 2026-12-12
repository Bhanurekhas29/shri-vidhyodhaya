<?php
// Admin: read or save the About Us "Our Vision / Our Mission" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['vm' => vm_get()]);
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

settings_set('about.vm', json_encode([
    'enabled'       => !empty($in['enabled']),
    'vision_title'  => $text('vision_title', 40, 'Vision title', true),
    'vision_text'   => $text('vision_text', 400, 'Vision text', true),
    'mission_title' => $text('mission_title', 40, 'Mission title', true),
    'mission_text'  => $text('mission_text', 400, 'Mission text', true),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
