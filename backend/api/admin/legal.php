<?php
// Admin: read or save the Privacy Policy and Terms of Admission pop-ups
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('footer');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['legal' => legal_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$out = [];
foreach (['privacy' => 'Privacy Policy', 'terms' => 'Terms of Admission'] as $key => $label) {
    $d = $in[$key] ?? null;
    if (!is_array($d)) $bad("$label is missing");
    $title = clean_text($d['title'] ?? '');
    if ($title === '' || mb_strlen($title) > 60) $bad("$label: enter a title (60 characters at most)");
    $sections = [];
    foreach (is_array($d['sections'] ?? null) ? $d['sections'] : [] as $i => $sec) {
        $no = $i + 1;
        $h = clean_text($sec['heading'] ?? '');
        $t = trim((string) ($sec['text'] ?? ''));
        $t = trim(preg_replace("/[ \t]+/", ' ', str_replace("\r", '', strip_tags($t))));
        if ($h === '' && $t === '') continue;
        if ($h === '' || mb_strlen($h) > 80) $bad("$label, section $no: enter a heading (80 characters at most)");
        if ($t === '' || mb_strlen($t) > 1500) $bad("$label, section $no: enter the text (1500 characters at most)");
        $sections[] = ['heading' => $h, 'text' => $t];
    }
    if (!$sections) $bad("$label needs at least one section");
    if (count($sections) > 20) $bad("$label: up to 20 sections");
    $out[$key] = ['title' => $title, 'sections' => $sections];
}
settings_set('site.legal', json_encode($out, JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
