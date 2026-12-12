<?php
// Admin: read or save the texts of the thank-you pop-up shown after an enquiry
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['thanks' => thanks_get()]);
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

$prefix = strtoupper(trim($in['ref_prefix'] ?? ''));
if (!preg_match('/^[A-Z0-9]{2,8}$/', $prefix)) $bad('Reference start: use 2 to 8 letters or numbers, like SVNPS');
$url = trim($in['btn_url'] ?? '');
if ($url !== '' && !preg_match('~^(/[A-Za-z0-9/_\-?=&#]*|https://[^\s<>"]+)$~', $url)) $bad('Button link must be a page like /courses or a link starting with https://');

settings_set('site.thanks', json_encode([
    'pill'       => $text('pill', 40, 'Small label'),
    'heading'    => $text('heading', 80, 'Heading', true),
    'text'       => $text('text', 320, 'Message', true),
    'ref_label'  => $text('ref_label', 30, 'Reference label', true),
    'ref_prefix' => $prefix,
    'phone'      => $text('phone', 80, 'Phone numbers'),
    'hours'      => $text('hours', 60, 'School hours'),
    'btn_text'   => $text('btn_text', 30, 'Button text'),
    'btn_url'    => $url,
    'close_text' => $text('close_text', 20, 'Close button text', true),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
