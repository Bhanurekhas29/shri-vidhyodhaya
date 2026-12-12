<?php
// Logged-in admin changes their own password
require_once __DIR__ . '/../../init.php';
require_admin();
require_method('POST');

$input   = get_input();
$current = $input['current'] ?? '';
$new     = $input['password'] ?? '';

$stmt = db()->prepare('SELECT password_hash FROM admins WHERE id = ?');
$stmt->execute([$_SESSION['admin_id']]);

if (!password_verify($current, $stmt->fetchColumn())) {
    respond(['success' => false, 'message' => 'Current password is wrong'], 400);
}
if ($error = password_error($new)) {
    respond(['success' => false, 'message' => $error], 400);
}
if ($new === $current) {
    respond(['success' => false, 'message' => 'New password must be different'], 400);
}

db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')
    ->execute([password_hash($new, PASSWORD_DEFAULT), $_SESSION['admin_id']]);
respond(['success' => true, 'message' => 'Password changed']);
