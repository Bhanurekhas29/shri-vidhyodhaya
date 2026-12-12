<?php
// Adds sample enquiries so the admin panel is not empty while building.
// Run:  php database/seed_demo.php   (only works if the table is empty)
// These 5 samples are kept on purpose (they show how the Enquiries page looks).
require_once __DIR__ . '/../config/config.php';

$pdo = new PDO('mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';dbname=' . DB_NAME . ';charset=utf8mb4', DB_USER, DB_PASS, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
]);

if ($pdo->query('SELECT COUNT(*) FROM enquiries')->fetchColumn() > 0) {
    exit("Table already has enquiries. Nothing added.\n");
}

// type, name, email, phone, class, message, status, hours ago
$samples = [
    ['admission', 'Ravi Sharma',  'ravi.sharma@example.com', '9876500011', 'Nursery', 'We would like to know the admission process and fees for Nursery next year.', 'new',  2],
    ['contact',   'Priya Kumar',  'priya.k@example.com',     '9876500012', null,      'Can we visit the school this Saturday morning?',                               'new',  5],
    ['admission', 'Meena Nair',   'meena.nair@example.com',  '9876500013', 'LKG',     'Please share the documents needed for LKG admission.',                         'read', 20],
    ['admission', 'Divya Raman',  'divya.r@example.com',     null,         'Class 1', 'Is there a seat available in Class 1? We are moving to the city next month.',  'new',  50],
    ['contact',   'Karthik S',    'karthik.s@example.com',   '9876500016', null,      'Do you offer after-school activities like music and sports?',                  'read', 72],
];

$stmt = $pdo->prepare('INSERT INTO enquiries (type, name, email, phone, class_name, message, status, created_at)
                       VALUES (?, ?, ?, ?, ?, ?, ?, DATE_SUB(NOW(), INTERVAL ? HOUR))');
foreach ($samples as $s) {
    $stmt->execute($s);
}
echo count($samples) . " sample enquiries added.\n";
