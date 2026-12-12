<?php
require_once __DIR__ . '/../../init.php';
require_method('POST');

$input = get_input();
$login = trim($input['login'] ?? '');

if ($login === '') {
    respond(['success' => false, 'message' => 'Enter your username or email'], 400);
}

// Same reply every time, so nobody can guess which accounts exist
$reply = ['success' => true, 'message' => 'If the account exists, a reset link has been sent to its email.'];

$stmt = db()->prepare('SELECT id, email FROM admins WHERE username = ? OR email = ? LIMIT 1');
$stmt->execute([$login, $login]);
$admin = $stmt->fetch();

if ($admin && $admin['email']) {
    // Make a random token; save only its hash
    $token = bin2hex(random_bytes(32));
    db()->prepare('DELETE FROM password_resets WHERE admin_id = ?')->execute([$admin['id']]);
    db()->prepare('INSERT INTO password_resets (admin_id, token_hash, expires_at)
                   VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? MINUTE))')
        ->execute([$admin['id'], hash('sha256', $token), RESET_MINUTES]);

    $link = SITE_URL . '/admin/reset-password?token=' . $token;
    send_mail(
        $admin['email'],
        'Reset your admin password',
        "Click the link to set a new password (valid for " . RESET_MINUTES . " minutes):\n$link\n\nIf you did not ask for this, ignore this email."
    );
}

respond($reply);
