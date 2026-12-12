<?php
// Admin: list enquiries (search, filters, pages)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/enquiry_filters.php';
require_permission('enquiries');

$page    = max(1, (int) ($_GET['page'] ?? 1));
$perPage = 10;
[$sqlWhere, $params] = enquiry_filter($_GET);

$pdo = db();

// Total for paging
$stmt = $pdo->prepare("SELECT COUNT(*) FROM enquiries $sqlWhere");
$stmt->execute($params);
$total  = (int) $stmt->fetchColumn();
$pages  = max(1, (int) ceil($total / $perPage));
$page   = min($page, $pages);
$offset = ($page - 1) * $perPage;

// LIMIT values are whole numbers we calculated, so they are safe to add
$stmt = $pdo->prepare("SELECT id, type, name, email, phone, class_name, child_age, child_name, message, status, created_at, archived_at, archived_by
    FROM enquiries $sqlWhere ORDER BY created_at DESC, id DESC LIMIT $perPage OFFSET $offset");
$stmt->execute($params);

// Counts for the status tabs
$counts = $pdo->query("SELECT
    COALESCE(SUM(archived_at IS NULL), 0) AS `all`,
    COALESCE(SUM(archived_at IS NULL AND status = 'new'), 0) AS `new`,
    COALESCE(SUM(archived_at IS NULL AND status = 'read'), 0) AS `read`,
    COALESCE(SUM(archived_at IS NOT NULL), 0) AS `archived`
    FROM enquiries")->fetch();

respond([
    'items'   => $stmt->fetchAll(),
    'total'   => $total,
    'page'    => $page,
    'pages'   => $pages,
    'perPage' => $perPage,
    'counts'  => array_map('intval', $counts),
]);
