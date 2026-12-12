<?php
// Shared image handling: check, resize and save uploads as WebP (smaller files)

// Open an image file with GD (png, jpeg or webp). Returns a GD image or null.
function image_open($path, $mime) {
    $img = match ($mime) {
        'image/png'  => @imagecreatefrompng($path),
        'image/jpeg' => @imagecreatefromjpeg($path),
        'image/webp' => @imagecreatefromwebp($path),
        default      => false,
    };
    if (!$img) return null;

    // Phone photos: turn the picture the right way up
    if ($mime === 'image/jpeg' && function_exists('exif_read_data')) {
        $exif = @exif_read_data($path);
        $turn = [3 => 180, 6 => -90, 8 => 90][$exif['Orientation'] ?? 0] ?? 0;
        if ($turn) $img = imagerotate($img, $turn, 0) ?: $img;
    }
    return $img;
}

// Make a smaller copy (never bigger than the original) and keep transparency
function image_resize($img, $maxWidth) {
    $w = imagesx($img);
    $h = imagesy($img);
    if ($w <= $maxWidth) return $img;
    $newW = $maxWidth;
    $newH = max(1, (int) round($h * $maxWidth / $w));
    $out = imagecreatetruecolor($newW, $newH);
    imagealphablending($out, false);
    imagesavealpha($out, true);
    imagefill($out, 0, 0, imagecolorallocatealpha($out, 0, 0, 0, 127));
    imagecopyresampled($out, $img, 0, 0, 0, 0, $newW, $newH, $w, $h);
    return $out;
}

// Check an uploaded file and save it as WebP in $dir.
// Returns ['file' => name, 'thumb' => name or null] or ['error' => message]
function image_save_upload($file, $dir, $prefix, $maxWidth = 1600, $thumbWidth = 0, $maxBytes = 8388608) {
    if (!$file || $file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
        $big = $file && in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true);
        return ['error' => $big ? 'The image is too large' : 'Choose an image to upload'];
    }
    if ($file['size'] > $maxBytes) {
        return ['error' => 'The image is too large (' . round($maxBytes / 1048576) . ' MB at most)'];
    }
    // The real type is read from the file, never from its name
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    if (!in_array($mime, ['image/png', 'image/jpeg', 'image/webp'], true) || !@getimagesize($file['tmp_name'])) {
        return ['error' => 'Use a PNG, JPG or WebP image'];
    }
    $img = image_open($file['tmp_name'], $mime);
    if (!$img) return ['error' => 'This file is not a valid image'];

    if (!is_dir($dir)) mkdir($dir, 0755, true);
    $name = $prefix . '-' . bin2hex(random_bytes(8)) . '.webp';

    $main = image_resize($img, $maxWidth);
    imagewebp($main, "$dir/$name", 82);

    $thumb = null;
    if ($thumbWidth) {
        if (!is_dir("$dir/thumbs")) mkdir("$dir/thumbs", 0755, true);
        imagewebp(image_resize($img, $thumbWidth), "$dir/thumbs/$name", 75);
        $thumb = $name;
    }
    return ['file' => $name, 'thumb' => $thumb];
}
