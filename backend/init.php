<?php
// Loaded at the top of every API file
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/helpers/response.php';
require_once __DIR__ . '/helpers/auth.php';
require_once __DIR__ . '/helpers/settings.php';
require_once __DIR__ . '/helpers/mail.php';

header('Content-Type: application/json; charset=utf-8');

// Hide raw PHP errors from visitors
ini_set('display_errors', '0');

// Safe session cookie for the admin login
$https = ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https' || !empty($_SERVER['HTTPS']);
session_set_cookie_params([
    'secure'   => $https,
    'httponly' => true,
    'samesite' => 'Lax',
    'path'     => '/',
]);
session_start();
