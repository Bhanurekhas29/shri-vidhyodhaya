<?php
// Admin: read or save the Home "Frequently Asked Questions" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['faq' => faq_get()]);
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

$items = [];
foreach (is_array($in['items'] ?? null) ? $in['items'] : [] as $n => $c) {
    $no = $n + 1;
    $items[] = [
        'q' => $clean($c['q'] ?? '', 160, "Question $no", true),
        'a' => $clean($c['a'] ?? '', 600, "Answer $no", true),
    ];
}
if (count($items) < 1 || count($items) > 20) $bad('Keep 1 to 20 questions');

settings_set('home.faq', json_encode([
    'enabled' => !empty($in['enabled']),
    'label'   => $clean($in['label'] ?? '', 40, 'Label'),
    'heading' => $clean($in['heading'] ?? '', 100, 'Heading', true),
    'text'    => $clean($in['text'] ?? '', 200, 'Sub-text'),
    'items'   => $items,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
