<?php
// Admin: numbers and recent enquiries for the dashboard
require_once __DIR__ . '/../../init.php';
require_admin();

// Enquiry numbers are only for admins who may open Enquiries
if (!in_array('enquiries', current_admin()['permissions'], true)) {
    respond(['restricted' => true]);
}

$pdo = db();

// Totals
$stats = $pdo->query("SELECT
    COUNT(*) AS total,
    COALESCE(SUM(status = 'new'), 0) AS new_count,
    COALESCE(SUM(type = 'admission'), 0) AS admission,
    COALESCE(SUM(type = 'contact'), 0) AS contact
    FROM enquiries WHERE archived_at IS NULL")->fetch();

// Enquiries per day for the last 7 days (days with none count as 0)
$rows = $pdo->query("SELECT DATE(created_at) AS d, COUNT(*) AS c FROM enquiries
    WHERE archived_at IS NULL AND created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) GROUP BY DATE(created_at)")->fetchAll();
$byDay = array_column($rows, 'c', 'd');
$week = [];
for ($i = 6; $i >= 0; $i--) {
    $day = date('Y-m-d', strtotime("-$i day"));
    $week[] = ['date' => $day, 'count' => (int) ($byDay[$day] ?? 0)];
}

$recent = $pdo->query('SELECT id, type, name, message, status, created_at FROM enquiries WHERE archived_at IS NULL ORDER BY created_at DESC, id DESC LIMIT 5')->fetchAll();

respond([
    'stats'  => array_map('intval', $stats),
    'week'   => $week,
    'recent' => $recent,
]);
