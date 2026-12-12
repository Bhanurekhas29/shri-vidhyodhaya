<?php
// Super admin: delete an admin (the super admin can never be deleted)
require_once __DIR__ . '/../../init.php';
require_super();
require_method('POST');

$id = (int) (get_input()['id'] ?? 0);
$stmt = db()->prepare('SELECT role FROM admins WHERE id = ?');
$stmt->execute([$id]);
$role = $stmt->fetchColumn();

if (!$role) respond(['success' => false, 'message' => 'User not found'], 404);
if ($role === 'super') respond(['success' => false, 'message' => 'The super admin cannot be deleted'], 400);

db()->prepare('DELETE FROM admins WHERE id = ?')->execute([$id]);
respond(['success' => true]);
