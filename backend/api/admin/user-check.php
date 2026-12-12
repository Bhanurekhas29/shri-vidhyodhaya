<?php
// Super admin: is this username free? (used while typing in the Add user form)
require_once __DIR__ . '/../../init.php';
require_super();

$username = trim($_GET['username'] ?? '');
$id       = (int) ($_GET['id'] ?? 0);

if (!preg_match('/^[A-Za-z0-9_.-]{3,30}$/', $username)) {
    respond(['valid' => false, 'available' => false, 'message' => '3-30 letters, numbers, dot, dash or underscore']);
}

$stmt = db()->prepare('SELECT COUNT(*) FROM admins WHERE username = ? AND id <> ?');
$stmt->execute([$username, $id]);
$taken = (bool) $stmt->fetchColumn();

respond(['valid' => true, 'available' => !$taken, 'message' => $taken ? 'This username is already taken' : 'Username is available']);
