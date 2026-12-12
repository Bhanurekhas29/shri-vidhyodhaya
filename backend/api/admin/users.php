<?php
// Super admin: list all admins
require_once __DIR__ . '/../../init.php';
require_super();

$rows = db()->query('SELECT id, username, email, role, permissions, is_active, created_at FROM admins ORDER BY role = \'super\' DESC, id')->fetchAll();
foreach ($rows as &$r) {
    $r['permissions'] = $r['role'] === 'super' ? all_permission_keys() : clean_permissions(json_decode($r['permissions'] ?: '[]', true));
    $r['is_active']   = (bool) $r['is_active'];
}
respond(['items' => $rows, 'allPermissions' => PERMISSION_KEYS]);
