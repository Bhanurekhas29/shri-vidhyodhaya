<?php
// Admin: read or save the Home "Admission Enquiry" form section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['enquiry' => enquiry_form_get()]);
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
$list = function ($arr, $max, $each, $label, $min = 0) use ($clean, $bad) {
    $out = [];
    foreach (is_array($arr) ? $arr : [] as $n => $t) {
        $t = $clean($t, $each, $label . ' ' . ($n + 1));
        if ($t !== '') $out[] = $t;
    }
    if (count($out) > $max) $bad("Keep $max $label lines at most");
    if (count($out) < $min) $bad("Add at least $min $label");
    return $out;
};

$programmes = $list($in['programmes'] ?? [], 12, 50, 'programme', 1);
if (count(array_unique($programmes)) !== count($programmes)) $bad('Each programme must be different');

settings_set('home.enquiry', json_encode([
    'enabled'    => !empty($in['enabled']),
    'pill'       => $clean($in['pill'] ?? '', 40, 'Pill text'),
    'heading'    => $clean($in['heading'] ?? '', 80, 'Title', true),
    'text'       => $clean($in['text'] ?? '', 260, 'Short text'),
    'features'   => $list($in['features'] ?? [], 5, 80, 'tick'),
    'desk_label' => $clean($in['desk_label'] ?? '', 40, 'Phone box label'),
    'desk_phone' => $clean($in['desk_phone'] ?? '', 60, 'Phone numbers'),
    'form_title' => $clean($in['form_title'] ?? '', 60, 'Form title', true),
    'form_text'  => $clean($in['form_text'] ?? '', 200, 'Form text'),
    'programmes' => $programmes,
    'btn_text'   => $clean($in['btn_text'] ?? '', 30, 'Button text', true),
    'note'       => $clean($in['note'] ?? '', 200, 'Privacy note'),
    'success'    => $clean($in['success'] ?? '', 120, 'Thank-you message', true),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
