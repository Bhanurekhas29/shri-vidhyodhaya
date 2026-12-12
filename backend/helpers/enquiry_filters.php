<?php
// Builds the WHERE part for the enquiry list and the Excel export
// Returns [sql, params]
function enquiry_filter($src) {
    $q      = trim($src['q'] ?? '');
    $status = $src['status'] ?? '';
    $type   = $src['type'] ?? '';

    $where  = [];
    $params = [];

    if ($q !== '') {
        $where[] = '(name LIKE ? OR email LIKE ? OR phone LIKE ? OR message LIKE ?)';
        $like = '%' . $q . '%';
        array_push($params, $like, $like, $like, $like);
    }
    // Archived rows only show in the Archived tab
    if ($status === 'archived') {
        $where[] = 'archived_at IS NOT NULL';
    } else {
        $where[] = 'archived_at IS NULL';
    }
    if (in_array($status, ['new', 'read'], true)) {
        $where[]  = 'status = ?';
        $params[] = $status;
    }
    if (in_array($type, ['admission', 'contact'], true)) {
        $where[]  = 'type = ?';
        $params[] = $type;
    }

    return [$where ? 'WHERE ' . implode(' AND ', $where) : '', $params];
}
