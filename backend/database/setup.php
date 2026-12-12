<?php
// Run from the terminal:  php database/setup.php
// Creates the database, tables and the first admin (safe to run again)
require_once __DIR__ . '/../config/config.php';

// Connect without a database name first
$pdo = new PDO('mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';charset=utf8mb4', DB_USER, DB_PASS, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
]);

$pdo->exec('CREATE DATABASE IF NOT EXISTS `' . DB_NAME . '` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
$pdo->exec('USE `' . DB_NAME . '`');
$pdo->exec(file_get_contents(__DIR__ . '/schema.sql'));

// Add a column to an older table if it is missing
function add_column($pdo, $table, $column, $definition) {
    $stmt = $pdo->prepare('SELECT COUNT(*) FROM information_schema.COLUMNS
                           WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?');
    $stmt->execute([DB_NAME, $table, $column]);
    if (!$stmt->fetchColumn()) {
        $pdo->exec("ALTER TABLE `$table` ADD COLUMN `$column` $definition");
    }
}
add_column($pdo, 'admins', 'email', 'VARCHAR(150) NULL UNIQUE AFTER username');
add_column($pdo, 'admins', 'failed_attempts', 'TINYINT UNSIGNED NOT NULL DEFAULT 0');
add_column($pdo, 'admins', 'locked_until', 'DATETIME NULL');
add_column($pdo, 'admins', 'role', "ENUM('super','admin') NOT NULL DEFAULT 'admin'");
add_column($pdo, 'admins', 'permissions', 'TEXT NULL');
add_column($pdo, 'admins', 'is_active', 'TINYINT(1) NOT NULL DEFAULT 1');

// The first admin is the super admin (only if there is none yet)
if (!$pdo->query("SELECT COUNT(*) FROM admins WHERE role = 'super'")->fetchColumn()) {
    $pdo->exec("UPDATE admins SET role = 'super' ORDER BY id LIMIT 1");
}

// Archive: enquiries are hidden, never deleted (who and when are kept)
add_column($pdo, 'enquiries', 'archived_at', 'DATETIME NULL');
add_column($pdo, 'enquiries', 'archived_by', 'VARCHAR(50) NULL');

// Admission form: child's age, and a longer programme/class name
add_column($pdo, 'enquiries', 'child_age', 'VARCHAR(30) NULL AFTER class_name');
add_column($pdo, 'enquiries', 'child_name', 'VARCHAR(100) NULL AFTER child_age');
$pdo->exec('ALTER TABLE enquiries MODIFY class_name VARCHAR(100) NULL');

// Enquiry status is now only new / read (old 'replied' rows become 'read')
$pdo->exec("UPDATE enquiries SET status = 'read' WHERE status = 'replied'");
$pdo->exec("ALTER TABLE enquiries MODIFY status ENUM('new','read') NOT NULL DEFAULT 'new'");

// First admin: created only if missing, so a changed password is never overwritten
$check = $pdo->prepare('SELECT COUNT(*) FROM admins WHERE username = ?');
$check->execute(['admin']);
if (!$check->fetchColumn()) {
    $hash = password_hash('Admin@2026', PASSWORD_DEFAULT);
    $pdo->prepare('INSERT INTO admins (username, email, password_hash) VALUES (?, ?, ?)')
        ->execute(['admin', 'admin@vidhyodhaya.local', $hash]);
    echo "Admin user created.\n";
}

// Give the old test admin a placeholder email if it has none
$pdo->exec("UPDATE admins SET email = 'admin@vidhyodhaya.local' WHERE username = 'admin' AND email IS NULL");

echo "Database ready.\n";
