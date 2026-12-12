<?php
require_once __DIR__ . '/../../init.php';
require_method('POST');

$input    = get_input();
$token    = $input['token'] ?? '';
$password = $input['password'] ?? '';

if ($error = password_error($password)) {
    respond(['success' => false, 'message' => $error], 400);
}

// Find a valid, unexpired token
$stmt = db()->prepare('SELECT id, admin_id FROM password_resets WHERE token_hash = ? AND expires_at > NOW() LIMIT 1');
$stmt->execute([hash('sha256', $token)]);
$reset = $stmt->fetch();

if (!$reset) {
    respond(['success' => false, 'message' => 'This reset link is invalid or has expired'], 400);
}

// Save the new password, unlock the account and use up the token
db()->prepare('UPDATE admins SET password_hash = ?, failed_attempts = 0, locked_until = NULL WHERE id = ?')
    ->execute([password_hash($password, PASSWORD_DEFAULT), $reset['admin_id']]);
db()->prepare('DELETE FROM password_resets WHERE admin_id = ?')->execute([$reset['admin_id']]);

respond(['success' => true, 'message' => 'Password changed. You can log in now.']);
