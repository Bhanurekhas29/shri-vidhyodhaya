<?php
// Admin: read or save the Home "Our Nurturing Campus" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['campus' => campus_get()]);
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

$heading = $clean($in['heading'] ?? '', 80, 'Title', true);
if (substr_count($heading, '*') % 2 !== 0) $bad('Title: every * needs a closing * (they mark the coloured words)');

$items = [];
foreach (is_array($in['items'] ?? null) ? $in['items'] : [] as $n => $c) {
    $no = $n + 1;
    if (!in_array($c['theme'] ?? '', CAMPUS_THEMES, true)) $bad("Box $no: choose a colour");
    if (!in_array($c['icon'] ?? '', CAMPUS_ICONS, true)) $bad("Box $no: choose an icon");
    $items[] = [
        'theme' => $c['theme'], 'icon' => $c['icon'],
        'title' => $clean($c['title'] ?? '', 40, "Box $no title", true),
        'text'  => $clean($c['text'] ?? '', 140, "Box $no text"),
    ];
}
if (count($items) > 6) $bad('Keep 6 boxes at most');

settings_set('home.campus', json_encode([
    'enabled' => !empty($in['enabled']),
    'label'   => $clean($in['label'] ?? '', 40, 'Label'),
    'heading' => $heading,
    'text'    => $clean($in['text'] ?? '', 200, 'Short text'),
    'tag'     => $clean($in['tag'] ?? '', 20, 'Box tag word'),
    'items'   => $items,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
