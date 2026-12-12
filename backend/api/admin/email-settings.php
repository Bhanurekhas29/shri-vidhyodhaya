<?php
// Admin: read or save the email (SMTP) settings
require_once __DIR__ . '/../../init.php';
require_permission('email-settings');

$fields = ['provider', 'host', 'port', 'encryption', 'username', 'from_email', 'from_name', 'enabled', 'notify_to'];

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $s = settings_get(array_map(fn($k) => "email.$k", array_merge($fields, ['password'])));
    $out = [];
    foreach ($fields as $k) $out[$k] = $s["email.$k"] ?? '';
    // The saved password is never sent back, only whether one exists
    $out['password_set'] = $s['email.password'] !== null && $s['email.password'] !== '';
    $out['enabled'] = $out['enabled'] === '1';
    respond($out);
}

require_method('POST');
$in = get_input();

$provider = $in['provider'] ?? 'custom';
$host     = trim($in['host'] ?? '');
$port     = (int) ($in['port'] ?? 0);
$enc      = $in['encryption'] ?? 'ssl';
$username = trim($in['username'] ?? '');
$fromMail = trim($in['from_email'] ?? '');
$fromName = clean_text($in['from_name'] ?? '');
$notify   = trim($in['notify_to'] ?? '');
$password = (string) ($in['password'] ?? '');
$enabled  = true; // sending is always on once the settings are saved

$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

if (!in_array($provider, ['gmail', 'hostinger'], true)) $bad('Choose a mail provider');
if (!preg_match('/^[A-Za-z0-9]([A-Za-z0-9.-]{0,251}[A-Za-z0-9])?$/', $host)) $bad('Enter a valid SMTP host, like smtp.gmail.com');
if ($port < 1 || $port > 65535) $bad('Enter a valid port number');
if (!in_array($enc, ['ssl', 'tls', 'none'], true)) $bad('Choose an encryption type');
if ($username === '' || preg_match('/[\r\n]/', $username) || strlen($username) > 150) $bad('Enter the SMTP username (usually the email address)');
if (!filter_var($fromMail, FILTER_VALIDATE_EMAIL)) $bad('Enter a valid From email');
if ($notify !== '' && !filter_var($notify, FILTER_VALIDATE_EMAIL)) $bad('Enter a valid email for the enquiries');
if (strlen($fromName) > 80) $bad('From name is too long');

// Gmail app passwords are 16 letters (Google shows them in groups of 4)
if ($password !== '') {
    if ($provider === 'gmail') {
        $password = preg_replace('/\s+/', '', $password);
        if (!preg_match('/^[a-z]{16}$/i', $password)) $bad('A Gmail App Password has 16 letters. Create one in your Google account (2-Step Verification must be on).');
    }
    if (strlen($password) > 200 || preg_match('/[\r\n]/', $password)) $bad('Password is not valid');
}

$had = settings_get(['email.password'])['email.password'];
if ($password === '' && !$had) $bad('Enter the Gmail App Password');

$values = compact('provider', 'host', 'port', 'username') + ['encryption' => $enc, 'from_email' => $fromMail, 'from_name' => $fromName, 'notify_to' => $notify, 'enabled' => $enabled ? '1' : '0'];
foreach ($values as $k => $v) settings_set("email.$k", (string) $v);
// An empty password box keeps the old password
if ($password !== '') settings_set('email.password', secret_encrypt($password));

respond(['success' => true, 'password_set' => $password !== '' || (bool) $had]);
