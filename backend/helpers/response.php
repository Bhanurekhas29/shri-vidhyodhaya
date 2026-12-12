<?php
// Send a JSON reply and stop
function respond($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

// Read JSON sent by the frontend
function get_input() {
    $json = json_decode(file_get_contents('php://input'), true);
    return is_array($json) ? $json : [];
}

// Only allow one request method
function require_method($method) {
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        respond(['success' => false, 'message' => 'Method not allowed'], 405);
    }
}
