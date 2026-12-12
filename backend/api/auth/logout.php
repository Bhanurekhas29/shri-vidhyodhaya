<?php
require_once __DIR__ . '/../../init.php';
require_method('POST');

// Clear the session
$_SESSION = [];
session_destroy();

respond(['success' => true]);
