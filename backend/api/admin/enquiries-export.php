<?php
// Admin: download enquiries as an Excel file (uses the same filters as the list)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/enquiry_filters.php';
require_once __DIR__ . '/../../helpers/xlsx.php';
require_permission('enquiries');

[$sqlWhere, $params] = enquiry_filter($_GET);

$stmt = db()->prepare("SELECT type, name, email, phone, class_name, child_age, child_name, message, status, created_at
    FROM enquiries $sqlWhere ORDER BY created_at DESC, id DESC LIMIT 5000");
$stmt->execute($params);

$rows = [];
foreach ($stmt->fetchAll() as $i => $e) {
    // Excel stores dates as days since 1900 (25569 = 1 Jan 1970)
    $serial = strtotime($e['created_at'] . ' UTC') / 86400 + 25569;
    $isNew  = $e['status'] === 'new';
    $rows[] = [
        [$i + 1, XL_CENTER, true],
        [round($serial, 8), XL_DATE, true],
        [ucfirst($e['type']), XL_CENTER, false],
        [$e['name'], XL_TEXT, false],
        [$e['phone'], XL_TEXT, false],
        [$e['email'], XL_TEXT, false],
        [$e['class_name'], XL_TEXT, false],
        [$e['child_age'], XL_TEXT, false],
        [$e['child_name'], XL_TEXT, false],
        [$e['message'], XL_WRAP, false],
        [$isNew ? 'New' : 'Read', $isNew ? XL_NEW : XL_READ, false],
    ];
}

xlsx_download(
    'Enquiries_' . date('Y-m-d') . '.xlsx',
    'Enquiries',
    ['S.No', 'Received', 'Type', 'Name', 'Phone', 'Email', 'Class / Programme', 'Child Age', 'Child Name', 'Message', 'Status'],
    [7, 22, 12, 24, 16, 30, 28, 14, 24, 60, 10],
    $rows
);
