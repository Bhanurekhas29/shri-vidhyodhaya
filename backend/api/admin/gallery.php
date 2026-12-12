<?php
// Admin: read or save the Gallery page (heading, filter categories and photos)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('gallery');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['gallery' => gallery_get(true, true)]);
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

$heading = $clean($in['heading'] ?? '', 80, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the pink words)');

$pageSize = (int)($in['page_size'] ?? 0);
if ($pageSize < 4 || $pageSize > 24) $bad('Photos per page must be between 4 and 24');

$cats = [];
$keys = [];
foreach (is_array($in['categories'] ?? null) ? $in['categories'] : [] as $n => $c) {
    $no = $n + 1;
    $key = is_array($c) ? ($c['key'] ?? '') : '';
    if (!preg_match('~^[a-z0-9\-]{1,30}$~', $key)) $bad("Category $no is not valid");
    if (isset($keys[$key])) $bad("Category $no is a duplicate");
    $keys[$key] = true;
    $cats[] = ['key' => $key, 'label' => $clean($c['label'] ?? '', 40, "Category $no name", true), 'enabled' => !empty($c['enabled'])];
}
if (count($cats) > 12) $bad('Use 12 categories at most');

$photos = [];
foreach (is_array($in['photos'] ?? null) ? $in['photos'] : [] as $n => $p) {
    $no = $n + 1;
    if (!is_array($p)) $bad("Photo $no is not valid");
    $file = is_array($p['photo'] ?? null) ? ($p['photo']['file'] ?? '') : ($p['photo'] ?? '');
    if (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $file) || !is_file(MEDIA_PATH . '/' . $file)) $bad("Photo $no is not available");
    $cat = $p['category'] ?? '';
    if ($cat !== '' && !isset($keys[$cat])) $bad("Photo $no: choose one of the categories");
    $class = $p['class'] ?? '';
    if ($class !== '' && !isset(GALLERY_CLASSES[$class])) $bad("Photo $no: choose a class");
    $photos[] = ['photo' => $file, 'tag' => $clean($p['tag'] ?? '', 25, "Photo $no tag"), 'title' => $clean($p['title'] ?? '', 60, "Photo $no title"), 'text' => $clean($p['text'] ?? '', 140, "Photo $no description"), 'category' => $cat, 'show' => !empty($p['show']), 'pinned' => !empty($p['pinned']), 'class' => $class];
}
if (count($photos) > 300) $bad('Use 300 photos at most');

settings_set('gallery', json_encode([
    'enabled' => !empty($in['enabled']),
    'label' => $clean($in['label'] ?? '', 40, 'Label'), 'heading' => $heading,
    'tagline' => $clean($in['tagline'] ?? '', 70, 'Tagline'), 'text' => $clean($in['text'] ?? '', 300, 'Paragraph'),
    'all_label' => $clean($in['all_label'] ?? '', 20, 'First tab name', true), 'page_size' => $pageSize,
    'categories' => $cats, 'photos' => $photos,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
