<?php
// Admin: upload a page or gallery image. It is resized and saved as WebP in backend/media.
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/images.php';
require_admin();
require_method('POST');

// Only these folders can be used
$folder = $_POST['folder'] ?? '';
if (!in_array($folder, ['library', 'gallery', 'pages'], true)) {
    respond(['success' => false, 'message' => 'Unknown folder'], 400);
}

$res = image_save_upload($_FILES['file'] ?? null, MEDIA_PATH . "/$folder", 'img', 1600, 480);
if (isset($res['error'])) {
    respond(['success' => false, 'message' => $res['error']], 400);
}
respond([
    'success' => true,
    'file'    => "$folder/{$res['file']}",
    'url'     => "/media/$folder/{$res['file']}",
    'thumb'   => "/media/$folder/thumbs/{$res['file']}",
]);
