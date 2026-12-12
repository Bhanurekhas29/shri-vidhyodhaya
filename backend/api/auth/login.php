<?php
require_once __DIR__ . '/../../init.php';
require_method('POST');

$input    = get_input();
$login    = trim($input['login'] ?? '');   // username or email
$password = $input['password'] ?? '';

if ($login === '' || $password === '') {
    respond(['success' => false, 'message' => 'Enter your username or email and password'], 400);
}

// Find the admin by username or email
$stmt = db()->prepare('SELECT * FROM admins WHERE username = ? OR email = ? LIMIT 1');
$stmt->execute([$login, $login]);
$admin = $stmt->fetch();

// Stop if the account is locked
if ($admin && $admin['locked_until'] && strtotime($admin['locked_until']) > time()) {
    $mins = ceil((strtotime($admin['locked_until']) - time()) / 60);
    respond(['success' => false, 'message' => "Too many tries. Try again in $mins minute(s)."], 429);
}

// Wrong user or password: count the try and lock after too many
if (!$admin || !password_verify($password, $admin['password_hash'])) {
    if ($admin) {
        $tries = $admin['failed_attempts'] + 1;
        if ($tries >= MAX_LOGIN_TRIES) {
            db()->prepare('UPDATE admins SET failed_attempts = 0, locked_until = DATE_ADD(NOW(), INTERVAL ? MINUTE) WHERE id = ?')
                ->execute([LOCK_MINUTES, $admin['id']]);
        } else {
            db()->prepare('UPDATE admins SET failed_attempts = ? WHERE id = ?')->execute([$tries, $admin['id']]);
        }
    }
    respond(['success' => false, 'message' => 'Wrong username/email or password'], 401);
}

// Switched-off account
if (!$admin['is_active']) {
    respond(['success' => false, 'message' => 'This account is switched off. Contact the super admin.'], 403);
}

// Correct: clear the counters and start a fresh session
db()->prepare('UPDATE admins SET failed_attempts = 0, locked_until = NULL WHERE id = ?')->execute([$admin['id']]);
session_regenerate_id(true);
$_SESSION['admin_id'] = $admin['id'];

respond(['success' => true, 'username' => $admin['username']]);
