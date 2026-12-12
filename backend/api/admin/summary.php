<?php
// Admin: small count used for the sidebar badge
require_once __DIR__ . '/../../init.php';
require_admin();

// No enquiries access: no badge
if (!in_array('enquiries', current_admin()['permissions'], true)) {
    respond(['new_count' => 0, 'latest' => []]);
}

$count = db()->query("SELECT COUNT(*) FROM enquiries WHERE status = 'new' AND archived_at IS NULL")->fetchColumn();

// Newest unread enquiries for the bell dropdown
$latest = db()->query("SELECT id, type, name, message, created_at FROM enquiries WHERE status = 'new' AND archived_at IS NULL ORDER BY id DESC LIMIT 5")->fetchAll();
foreach ($latest as &$row) {
    $row['id'] = (int) $row['id'];
    $row['message'] = mb_strimwidth((string) $row['message'], 0, 70, '…');
}
unset($row);

respond(['new_count' => (int) $count, 'latest' => $latest]);
