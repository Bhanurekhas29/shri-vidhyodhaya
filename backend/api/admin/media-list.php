<?php
// Admin: list the images in the media library (for the image picker)
require_once __DIR__ . '/../../init.php';
require_admin();

$out = [];
foreach (['pages', 'library'] as $folder) {
    $files = glob(MEDIA_PATH . "/$folder/*.webp") ?: [];
    // Newest first so fresh uploads are easy to find
    usort($files, fn($a, $b) => filemtime($b) <=> filemtime($a));
    foreach ($files as $path) {
        $name = basename($path);
        $out[] = [
            'file'  => "$folder/$name",
            'url'   => "/media/$folder/$name",
            'thumb' => is_file(MEDIA_PATH . "/$folder/thumbs/$name") ? "/media/$folder/thumbs/$name" : "/media/$folder/$name",
        ];
    }
}
respond(['images' => $out]);
