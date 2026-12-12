<?php
// Admin: read or save the floating WhatsApp, call and email buttons
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('header');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['floating' => floating_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

// Keep line breaks in the email text but drop tags and stray characters
$multi = function ($key, $max, $label, $required = false) use ($in, $bad) {
    $v = trim(strip_tags(str_replace("", '', (string) ($in[$key] ?? ''))));
    if ($required && $v === '') $bad("$label is required");
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};
$subject = clean_text($in['mail_subject'] ?? '');
if (mb_strlen($subject) > 100) $bad('Email subject is too long (100 characters at most)');

settings_set('site.floating', json_encode([
    'enabled'      => !empty($in['enabled']),
    'wa_enabled'   => !empty($in['wa_enabled']),
    'call_enabled' => !empty($in['call_enabled']),
    'mail_enabled' => !empty($in['mail_enabled']),
    'wa_message'   => $multi('wa_message', 400, 'WhatsApp message'),
    'mail_subject' => $subject,
    'mail_body'    => $multi('mail_body', 800, 'Email text'),
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
