<?php
// Admin: send a test email with the saved settings
require_once __DIR__ . '/../../init.php';
require_permission('email-settings');
require_method('POST');

// One test every 5 seconds
if (time() - ($_SESSION['mail_test_at'] ?? 0) < 5) {
    respond(['success' => false, 'message' => 'Please wait a few seconds and try again'], 429);
}
$_SESSION['mail_test_at'] = time();

$to = trim(get_input()['to'] ?? '');
if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
    respond(['success' => false, 'message' => 'Enter a valid email to send the test to'], 400);
}

$cfg = email_config();
if (!$cfg['host'] || !$cfg['username'] || !$cfg['password'] || !$cfg['from_email']) {
    respond(['success' => false, 'message' => 'Save the email settings (with password) first'], 400);
}

[$ok, $error] = smtp_send($cfg, $to, 'Test email from your school website', "This is a test email.\n\nYour email settings are working.") + [1 => ''];
respond($ok ? ['success' => true, 'message' => "Test email sent to $to"] : ['success' => false, 'message' => $error], $ok ? 200 : 400);
