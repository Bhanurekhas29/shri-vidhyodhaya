<?php
// Admin: change an enquiry status (new / read)
require_once __DIR__ . '/../../init.php';
require_permission('enquiries');
require_method('POST');

$in     = get_input();
$id     = (int) ($in['id'] ?? 0);
$status = $in['status'] ?? '';

if (!$id || !in_array($status, ['new', 'read'], true)) {
    respond(['success' => false, 'message' => 'Invalid request'], 400);
}

db()->prepare('UPDATE enquiries SET status = ? WHERE id = ?')->execute([$status, $id]);
respond(['success' => true]);
