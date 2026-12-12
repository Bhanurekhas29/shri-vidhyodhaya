<?php
// Admin: upload or remove the header logo, footer logo or favicon
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/images.php';
require_permission('brand-credit');
require_method('POST');

$kind = $_POST['kind'] ?? '';
if (!in_array($kind, ['header_logo', 'footer_logo', 'favicon'], true)) {
    respond(['success' => false, 'message' => 'Unknown image type'], 400);
}

$dir = MEDIA_PATH . '/brand';
if (!is_dir($dir)) mkdir($dir, 0755, true);

// Delete the old file (only files we created ourselves)
function brand_remove_old($dir, $kind) {
    $old = settings_get(["brand.$kind"])["brand.$kind"];
    if ($old && preg_match('/^[a-z_]+-[0-9a-f]{16}\.(png|jpg|webp|ico)$/', $old) && is_file("$dir/$old")) {
        unlink("$dir/$old");
    }
}

if (!empty($_POST['remove'])) {
    brand_remove_old($dir, $kind);
    settings_set("brand.$kind", '');
    respond(['success' => true, 'url' => '']);
}

$file = $_FILES['file'] ?? null;
if (!$file || $file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
    $tooBig = $file && in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true);
    respond(['success' => false, 'message' => $tooBig ? 'The image is too large' : 'Choose an image to upload'], 400);
}

// Logos: resized and saved as WebP by the shared helper
if ($kind !== 'favicon') {
    $res = image_save_upload($file, $dir, $kind, 800, 0, 2 * 1024 * 1024);
    if (isset($res['error'])) respond(['success' => false, 'message' => $res['error']], 400);
    brand_remove_old($dir, $kind);
    settings_set("brand.$kind", $res['file']);
    respond(['success' => true, 'url' => '/media/brand/' . $res['file']]);
}

// Favicon: size and type are checked on the server (the file name is never trusted)
$isIcon = true;
if ($file['size'] > ($isIcon ? 512 * 1024 : 2 * 1024 * 1024)) {
    respond(['success' => false, 'message' => 'The image is too large (' . ($isIcon ? '512 KB' : '2 MB') . ' at most)'], 400);
}
$mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
$types = ['image/png' => 'png', 'image/jpeg' => 'jpg', 'image/webp' => 'webp'];
if ($isIcon) { $types['image/x-icon'] = 'ico'; $types['image/vnd.microsoft.icon'] = 'ico'; }
if (!isset($types[$mime])) {
    respond(['success' => false, 'message' => 'Use a PNG, JPG or WebP image' . ($isIcon ? ' (or ICO)' : '')], 400);
}
if ($types[$mime] !== 'ico' && !@getimagesize($file['tmp_name'])) {
    respond(['success' => false, 'message' => 'This file is not a valid image'], 400);
}

$name = $kind . '-' . bin2hex(random_bytes(8)) . '.' . $types[$mime];
if (!move_uploaded_file($file['tmp_name'], "$dir/$name")) {
    respond(['success' => false, 'message' => 'Could not save the image'], 500);
}
brand_remove_old($dir, $kind);
settings_set("brand.$kind", $name);
respond(['success' => true, 'url' => "/media/brand/$name"]);
