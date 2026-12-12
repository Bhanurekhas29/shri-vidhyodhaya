<?php
// Admin: upload a video file (MP4 or WebM, up to 100 MB) into backend/media/videos
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_admin();
require_method('POST');

$fail = fn($m) => respond(['success' => false, 'message' => $m], 400);
$file = $_FILES['file'] ?? null;
if (!$file || $file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
    $big = $file && in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true);
    $fail($big ? 'The video is too large (' . VIDEO_MAX_MB . ' MB at most)' : 'Choose a video to upload');
}
if ($file['size'] > VIDEO_MAX_MB * 1048576) $fail('The video is too large (' . VIDEO_MAX_MB . ' MB at most)');

// The real type is read from the file, never from its name
$mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
$ext  = ['video/mp4' => 'mp4', 'video/webm' => 'webm'][$mime] ?? null;
if (!$ext) $fail('Use an MP4 or WebM video');

$dir = MEDIA_PATH . '/videos';
if (!is_dir($dir)) mkdir($dir, 0755, true);
$name = 'vid-' . bin2hex(random_bytes(8)) . '.' . $ext;
if (!move_uploaded_file($file['tmp_name'], "$dir/$name")) $fail('Could not save the video');

respond(['success' => true, 'file' => "videos/$name", 'url' => "/media/videos/$name"]);
