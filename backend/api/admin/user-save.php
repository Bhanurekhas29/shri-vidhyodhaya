<?php
// Super admin: add a new admin or edit one (send id to edit)
require_once __DIR__ . '/../../init.php';
require_super();
require_method('POST');

$in       = get_input();
$id       = (int) ($in['id'] ?? 0);
$username = trim($in['username'] ?? '');
$email    = trim($in['email'] ?? '');
$password = $in['password'] ?? '';
$active   = !empty($in['is_active']) ? 1 : 0;
$perms    = clean_permissions($in['permissions'] ?? []);

$pdo = db();
$user = null;
if ($id) {
    $stmt = $pdo->prepare('SELECT id, role FROM admins WHERE id = ?');
    $stmt->execute([$id]);
    $user = $stmt->fetch();
    if (!$user) respond(['success' => false, 'message' => 'User not found'], 404);
}

if (!preg_match('/^[A-Za-z0-9_.-]{3,30}$/', $username)) {
    respond(['success' => false, 'message' => 'Username: 3-30 letters, numbers, dot, dash or underscore'], 400);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(['success' => false, 'message' => 'Enter a valid email'], 400);
}
if (!$id || $password !== '') {
    if ($error = password_error($password)) respond(['success' => false, 'message' => $error], 400);
}

// Username and email must be unique
$dup = $pdo->prepare('SELECT COUNT(*) FROM admins WHERE (username = ? OR email = ?) AND id <> ?');
$dup->execute([$username, $email, $id]);
if ($dup->fetchColumn()) {
    respond(['success' => false, 'message' => 'Username or email is already used'], 400);
}

if ($user) {
    // The super admin always stays active with full access
    $isSuper = $user['role'] === 'super';
    $sql = 'UPDATE admins SET username = ?, email = ?, permissions = ?, is_active = ?' . ($password !== '' ? ', password_hash = ?, failed_attempts = 0, locked_until = NULL' : '') . ' WHERE id = ?';
    $args = [$username, $email, $isSuper ? null : json_encode($perms), $isSuper ? 1 : $active];
    if ($password !== '') $args[] = password_hash($password, PASSWORD_DEFAULT);
    $args[] = $id;
    $pdo->prepare($sql)->execute($args);
} else {
    $pdo->prepare('INSERT INTO admins (username, email, password_hash, role, permissions, is_active) VALUES (?, ?, ?, \'admin\', ?, ?)')
        ->execute([$username, $email, password_hash($password, PASSWORD_DEFAULT), json_encode($perms), $active]);
}
respond(['success' => true]);
