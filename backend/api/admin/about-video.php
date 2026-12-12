<?php
// Admin: read or save the About Us "See the Magic of Learning" (campus videos) section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('about');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['video' => vid_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$clean = function ($v, $max, $label, $required = false) use ($bad) {
    $v = clean_text($v ?? '');
    if ($required && $v === '') $bad("$label is required");
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};
// Photo: only files that exist in the media library or pages folder
$photoOf = function ($c, $label) use ($bad) {
    $p = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($p !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $p) || !is_file(MEDIA_PATH . '/' . $p))) $bad("$label: the photo is not available");
    return $p;
};
// Video: an uploaded file or a social media link, not both. Returns [link, file].
$urlOf = function ($c, $label) use ($bad) {
    $u = trim($c['url'] ?? '');
    if (!video_link_ok($u)) $bad("$label: use a YouTube, Instagram, Facebook, Twitter/X or Vimeo link starting with https://");
    $f = video_file_of($c, $label, $bad);
    return $f !== '' ? ['', $f] : [$u, ''];
};

$heading = $clean($in['heading'] ?? '', 90, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$m = is_array($in['main'] ?? null) ? $in['main'] : [];
$mv = $urlOf($m, 'Featured video');
$main = [
    'photo'    => $photoOf($m, 'Featured video'), 'alt' => $clean($m['alt'] ?? '', 200, 'Photo description'),
    'url'      => $mv[0], 'video' => $mv[1],
    'badge'    => $clean($m['badge'] ?? '', 30, 'Featured badge'),
    'eyebrow'  => $clean($m['eyebrow'] ?? '', 40, 'Featured small heading'),
    'title'    => $clean($m['title'] ?? '', 70, 'Featured title', true),
    'text'     => $clean($m['text'] ?? '', 200, 'Featured text'),
    'duration' => $clean($m['duration'] ?? '', 15, 'Featured length'),
];

$videos = [];
foreach (is_array($in['videos'] ?? null) ? $in['videos'] : [] as $n => $c) {
    $no = $n + 1;
    if (!is_array($c)) $bad("Video $no is not valid");
    if (!in_array($c['color'] ?? '', STEMP_COLORS, true)) $bad("Video $no: choose a colour");
    $uv = $urlOf($c, "Video $no");
    $videos[] = [
        'color' => $c['color'], 'photo' => $photoOf($c, "Video $no"), 'alt' => $clean($c['alt'] ?? '', 200, 'Photo description'), 'url' => $uv[0], 'video' => $uv[1],
        'tag'   => $clean($c['tag'] ?? '', 30, "Video $no tag"),
        'title' => $clean($c['title'] ?? '', 60, "Video $no title", true),
        'text'  => $clean($c['text'] ?? '', 140, "Video $no text"),
    ];
}
if (count($videos) > 6) $bad('Keep 6 small videos at most');

settings_set('about.video', json_encode([
    'enabled' => !empty($in['enabled']),
    'label'   => $clean($in['label'] ?? '', 40, 'Label'),
    'heading' => $heading,
    'text'    => $clean($in['text'] ?? '', 300, 'Short text'),
    'main'    => $main,
    'videos'  => $videos,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
