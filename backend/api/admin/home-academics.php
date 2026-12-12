<?php
// Admin: read or save the Home "Our Academics" section (the train)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['academics' => academics_get()]);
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

$heading = $clean($in['heading'] ?? '', 100, 'Heading', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Heading: every * needs a closing * (they mark the coloured words)');

$cars = [];
foreach (is_array($in['cars'] ?? null) ? $in['cars'] : [] as $n => $c) {
    $no = $n + 1;
    if (!in_array($c['color'] ?? '', ACAD_COLORS, true)) $bad("Car $no: choose a colour");
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Car $no: the photo is not available");
    $url = trim($c['url'] ?? '');
    if ($url !== '' && !$linkOk($url)) $bad("Car $no: link must start with / or https://");
    $cars[] = [
        'color' => $c['color'], 'photo' => $photo, 'alt' => clean_text($c['alt'] ?? ''), 'aria' => clean_text($c['aria'] ?? ''),  'url' => $url,
        'chip'  => $clean($c['chip'] ?? '', 24, "Car $no label"),
        'title' => $clean($c['title'] ?? '', 24, "Car $no title", true),
        'text'  => $clean($c['text'] ?? '', 120, "Car $no text"),
    ];
}
if (count($cars) < 2 || count($cars) > 6) $bad('Keep 2 to 6 cars');

settings_set('home.academics', json_encode([
    'enabled'    => !empty($in['enabled']),
    'label'      => $clean($in['label'] ?? '', 40, 'Label'),
    'heading'    => $heading,
    'subtitle'   => $clean($in['subtitle'] ?? '', 200, 'Subtitle'),
    'engine'     => $clean($in['engine'] ?? '', 24, 'Train name'),
    'route_name' => $clean($in['route_name'] ?? '', 30, 'Route name'),
    'flag'       => $clean($in['flag'] ?? '', 8, 'Flag text'),
    'btn_text'   => $clean($in['btn_text'] ?? '', 20, 'Button text'),
    'cars'       => $cars,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
