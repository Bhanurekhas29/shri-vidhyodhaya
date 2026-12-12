<?php
// Admin: read or save the texts of the About Us "Online Admission Desk" form
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['form' => aform_get()]);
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

settings_set('about.form', json_encode([
    'enabled'  => !empty($in['enabled']),
    'label'    => $text('label', 40, 'Small label'),
    'heading'  => $text('heading', 100, 'Heading', true),
    'text'     => $text('text', 200, 'Short text'),
    'btn_text' => $text('btn_text', 30, 'Button text', true),
    'note'     => $text('note', 200, 'Note under the button'),
    'success'  => $text('success', 200, 'Thank-you message', true),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
