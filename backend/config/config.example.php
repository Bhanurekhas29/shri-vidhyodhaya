<?php
// Use one time zone for PHP and MySQL
date_default_timezone_set('Asia/Kolkata');
define('DB_TIMEZONE', '+05:30');

// Database settings. On a host (Render) they come from environment variables; locally edit the values after the ?:
define('DB_HOST', getenv('DB_HOST') ?: '127.0.0.1');
define('DB_PORT', getenv('DB_PORT') ?: '3306');
define('DB_NAME', getenv('DB_NAME') ?: 'vidhyodhaya_db');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') ?: 'your-database-password');
// '1' = encrypted connection (TiDB Cloud needs it)
define('DB_SSL', getenv('DB_SSL') ?: '0');

// Folder where uploaded images are saved (not in the database)
define('MEDIA_PATH', dirname(__DIR__) . '/media');

// Website address used inside reset-password emails
define('SITE_URL', rtrim(getenv('SITE_URL') ?: 'http://localhost:5173', '/'));

// Email mode: 'log' writes emails to backend/logs/mail.log (for testing)
// Change to 'mail' when email sending is set up
define('MAIL_MODE', 'log');
define('MAIL_FROM', 'no-reply@vidhyodhaya.local');

// Secret key used to encrypt saved passwords (the email password). Keep it private, never change it later.
define('APP_KEY', getenv('APP_KEY') ?: 'change-this-to-a-long-random-string');

// Login lock: after this many wrong tries, lock for some minutes
define('MAX_LOGIN_TRIES', 5);
define('LOCK_MINUTES', 15);

// Reset link stays valid for this many minutes
define('RESET_MINUTES', 60);
