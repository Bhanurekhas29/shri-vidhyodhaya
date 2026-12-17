<?php
// Admin: read or save the Home "Life at Shri Vidhyodhaya" (videos) section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['life' => life_get()]);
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

$heading = $clean($in['heading'] ?? '', 90, 'Title', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Title: every * needs a closing * (they mark the coloured words)');

$videos = [];
foreach (is_array($in['videos'] ?? null) ? $in['videos'] : [] as $n => $c) {
    $no = $n + 1;
    if (!in_array($c['theme'] ?? '', LIFE_THEMES, true)) $bad("Video $no: choose a colour");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Video $no: the photo is not available");
    // Video: an uploaded file or a social media link, not both
    $url = trim($c['url'] ?? '');
    if (!video_link_ok($url)) $bad("Video $no: use a YouTube, Instagram, Facebook, Twitter/X or Vimeo link starting with https://");
    $vfile = video_file_of($c, "Video $no", $bad);
    if ($vfile !== '') $url = '';
    $videos[] = [
        'theme' => $c['theme'], 'photo' => $photo, 'alt' => clean_text($c['alt'] ?? ''),  'url' => $url, 'video' => $vfile,
        'category' => $clean($c['category'] ?? '', 30, "Video $no small heading"),
        'title'    => $clean($c['title'] ?? '', 40, "Video $no title", true),
        'text'     => $clean($c['text'] ?? '', 100, "Video $no text"),
        'headline' => $clean($c['headline'] ?? '', 70, "Video $no big title"),
        'detail'   => $clean($c['detail'] ?? '', 140, "Video $no big text"),
        'tag'      => $clean($c['tag'] ?? '', 20, "Video $no tag"),
    ];
}
if (count($videos) > 3) $bad('Keep 3 videos at most');

settings_set('home.life', json_encode([
    'enabled' => !empty($in['enabled']),
    'label'   => $clean($in['label'] ?? '', 40, 'Label'),
    'heading' => $heading,
    'text'    => $clean($in['text'] ?? '', 220, 'Short text'),
    'videos'  => $videos,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
