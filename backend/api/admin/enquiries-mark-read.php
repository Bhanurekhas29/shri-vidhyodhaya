<?php
// Admin: mark every new (not archived) enquiry as read
require_once __DIR__ . '/../../init.php';
require_permission('enquiries');
require_method('POST');

$stmt = db()->prepare("UPDATE enquiries SET status = 'read' WHERE status = 'new' AND archived_at IS NULL");
$stmt->execute();
respond(['success' => true, 'updated' => $stmt->rowCount()]);
