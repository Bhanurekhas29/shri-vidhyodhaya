<?php
// Admin: read or save the Home "School Updates" (News & Events) section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['news' => news_get()]);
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
$linkOk = fn($u) => (bool)preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $u);

$items = [];
foreach (is_array($in['items'] ?? null) ? $in['items'] : [] as $n => $c) {
    $no = $n + 1;
    if (!in_array($c['theme'] ?? '', NEWS_THEMES, true)) $bad("Item $no: choose a colour");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Item $no: the photo is not available");
    $url = trim($c['url'] ?? '');
    if ($url !== '' && !$linkOk($url)) $bad("Item $no: link must start with / or https://");
    $items[] = [
        'theme' => $c['theme'], 'photo' => $photo, 'alt' => clean_text($c['alt'] ?? ''), 'aria' => clean_text($c['aria'] ?? ''),  'url' => $url,
        'tag'   => $clean($c['tag'] ?? '', 30, "Item $no tag"),
        'title' => $clean($c['title'] ?? '', 40, "Item $no title", true),
        'text'  => $clean($c['text'] ?? '', 160, "Item $no text"),
    ];
}
if (count($items) > 6) $bad('Keep 6 items at most');

settings_set('home.news', json_encode([
    'enabled'  => !empty($in['enabled']),
    'label'    => $clean($in['label'] ?? '', 40, 'Label'),
    'heading'  => $clean($in['heading'] ?? '', 60, 'Title', true),
    'text'     => $clean($in['text'] ?? '', 200, 'Short text'),
    'btn_text' => $clean($in['btn_text'] ?? '', 20, 'Link text'),
    'items'    => $items,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
