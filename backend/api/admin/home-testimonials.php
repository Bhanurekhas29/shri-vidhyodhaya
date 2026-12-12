<?php
// Admin: read or save the Home "Parent Testimonials" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['testimonials' => testimonials_get()]);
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

// Title: *purple words* and ~orange words~
$heading = $clean($in['heading'] ?? '', 90, 'Title', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Title: every * needs a closing * (they mark the purple words)');
if (substr_count($heading, '~') % 2 !== 0) $bad('Title: every ~ needs a closing ~ (they mark the orange words)');

$items = [];
foreach (is_array($in['items'] ?? null) ? $in['items'] : [] as $n => $c) {
    $no = $n + 1;
    $stars = (int)($c['stars'] ?? 5);
    if ($stars < 1 || $stars > 5) $bad("Parent $no: stars must be 1 to 5");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Parent $no: the photo is not available");
    $items[] = [
        'photo' => $photo, 'alt' => clean_text($c['alt'] ?? ''),  'stars' => $stars,
        'name'  => $clean($c['name'] ?? '', 40, "Parent $no name", true),
        'role'  => $clean($c['role'] ?? '', 50, "Parent $no role"),
        'quote' => $clean($c['quote'] ?? '', 300, "Parent $no words", true),
    ];
}
if (count($items) < 1) $bad('Add at least one testimonial');
if (count($items) > 8) $bad('Keep 8 testimonials at most');

settings_set('home.testimonials', json_encode([
    'enabled'    => !empty($in['enabled']),
    'label'      => $clean($in['label'] ?? '', 40, 'Label'),
    'heading'    => $heading,
    'text'       => $clean($in['text'] ?? '', 220, 'Short text'),
    'card_label' => $clean($in['card_label'] ?? '', 40, 'Card small heading'),
    'card_title' => $clean($in['card_title'] ?? '', 50, 'Card title'),
    'items'      => $items,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
