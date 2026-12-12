<?php
// Admin: archive or restore an enquiry (nothing is ever deleted)
require_once __DIR__ . '/../../init.php';
require_permission('enquiries');
require_method('POST');

$input   = get_input();
$id      = (int) ($input['id'] ?? 0);
$restore = !empty($input['restore']);
if (!$id) {
    respond(['success' => false, 'message' => 'Invalid request'], 400);
}

$pdo = db();
if ($restore) {
    $pdo->prepare('UPDATE enquiries SET archived_at = NULL, archived_by = NULL WHERE id = ?')->execute([$id]);
} else {
    // Remember who archived it and when
    $who = $pdo->prepare('SELECT username FROM admins WHERE id = ?');
    $who->execute([$_SESSION['admin_id']]);
    $pdo->prepare('UPDATE enquiries SET archived_at = NOW(), archived_by = ? WHERE id = ? AND archived_at IS NULL')
        ->execute([$who->fetchColumn() ?: 'admin', $id]);
}
respond(['success' => true]);
