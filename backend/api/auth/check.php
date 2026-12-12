<?php
require_once __DIR__ . '/../../init.php';

// Tell the frontend if the admin is logged in (who, role and allowed pages)
$admin = current_admin();
if (!$admin) {
    $_SESSION = [];
    respond(['loggedIn' => false]);
}

respond(['loggedIn' => true, 'admin' => [
    'username'    => $admin['username'],
    'email'       => $admin['email'],
    'role'        => $admin['role'],
    'permissions' => $admin['permissions'],
]]);
