<?php
// Pages a normal admin can be given (Dashboard is always allowed, Users is super admin only)
const PERMISSION_KEYS = ['enquiries', 'header', 'footer', 'home', 'about', 'courses', 'gallery', 'email-settings', 'seo-settings', 'brand-credit'];

// Each page has two rights: 'home' = can view it, 'home:edit' = can also change it
function all_permission_keys() {
    return array_merge(PERMISSION_KEYS, array_map(fn($k) => "$k:edit", PERMISSION_KEYS));
}

// Keep only valid rights; edit always includes view
function clean_permissions($list) {
    $list = is_array($list) ? $list : [];
    foreach ($list as $key) {
        if (is_string($key) && substr($key, -5) === ':edit') $list[] = substr($key, 0, -5);
    }
    return array_values(array_intersect(all_permission_keys(), $list));
}

// The logged-in admin row (null if none, deleted or switched off)
function current_admin() {
    static $admin = false;
    if ($admin !== false) return $admin;
    $admin = null;
    if (!empty($_SESSION['admin_id'])) {
        $stmt = db()->prepare('SELECT id, username, email, role, permissions, is_active FROM admins WHERE id = ?');
        $stmt->execute([$_SESSION['admin_id']]);
        $row = $stmt->fetch();
        if ($row && $row['is_active']) {
            $row['permissions'] = $row['role'] === 'super'
                ? all_permission_keys()
                : clean_permissions(json_decode($row['permissions'] ?: '[]', true));
            $admin = $row;
        }
    }
    return $admin;
}

// Is an admin logged in?
function is_admin() {
    return current_admin() !== null;
}

// Stop with 401 if not logged in (use at top of admin APIs)
function require_admin() {
    if (!is_admin()) {
        respond(['success' => false, 'message' => 'Please log in'], 401);
    }
}

// Stop with 403 if the admin may not use this page
// Reading (GET) needs the view right; saving anything (POST etc.) needs the edit right
function require_permission($key) {
    require_admin();
    $perms = current_admin()['permissions'];
    if (!in_array($key, $perms, true)) {
        respond(['success' => false, 'message' => 'You do not have access to this page'], 403);
    }
    if (!in_array($_SERVER['REQUEST_METHOD'] ?? 'GET', ['GET', 'HEAD', 'OPTIONS'], true) && !in_array("$key:edit", $perms, true)) {
        respond(['success' => false, 'message' => 'You can only view this page. You do not have permission to make changes.'], 403);
    }
}

// Only the super admin may continue
function require_super() {
    require_admin();
    if (current_admin()['role'] !== 'super') {
        respond(['success' => false, 'message' => 'Only the super admin can do this'], 403);
    }
}

// Password rules: 8+ characters with upper, lower and a number (returns an error text or null)
function password_error($password) {
    if (strlen($password) < 8 || !preg_match('/[A-Z]/', $password) || !preg_match('/[a-z]/', $password) || !preg_match('/\d/', $password)) {
        return 'Password needs 8+ characters with upper case, lower case and a number';
    }
    return null;
}
