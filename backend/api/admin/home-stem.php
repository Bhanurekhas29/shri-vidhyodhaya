<?php
// Admin: read or save the Home "STEM Powered School" section
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('home');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['stem' => stem_get()]);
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

// The four STEM boxes (Science, Technology, Engineering, Mathematics)
$chips = [];
$rows = is_array($in['chips'] ?? null) ? array_values($in['chips']) : [];
for ($i = 0; $i < 4; $i++) {
    $chips[] = [
        'title' => $clean($rows[$i]['title'] ?? '', 20, 'Box ' . ($i + 1) . ' title', true),
        'text'  => $clean($rows[$i]['text'] ?? '', 50, 'Box ' . ($i + 1) . ' text'),
    ];
}

$programmes = [];
foreach (is_array($in['programmes'] ?? null) ? $in['programmes'] : [] as $n => $c) {
    $no = $n + 1;
    if (!in_array($c['theme'] ?? '', STEM_THEMES, true)) $bad("Card $no: choose a colour");
    foreach (['tag_icon', 'feature_icon'] as $k) {
        if (!in_array($c[$k] ?? '', STEM_ICONS, true)) $bad("Card $no: choose an icon");
    }
    $photo = is_array($c['photo'] ?? null) ? ($c['photo']['file'] ?? '') : ($c['photo'] ?? '');
    if ($photo !== '' && (!preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $photo) || !is_file(MEDIA_PATH . '/' . $photo))) $bad("Card $no: the photo is not available");
    $url = trim($c['url'] ?? '');
    if ($url !== '' && !$linkOk($url)) $bad("Card $no: link must start with / or https://");
    $programmes[] = [
        'theme' => $c['theme'], 'tag_icon' => $c['tag_icon'], 'feature_icon' => $c['feature_icon'], 'photo' => $photo, 'alt' => clean_text($c['alt'] ?? ''), 'aria' => clean_text($c['aria'] ?? ''),  'url' => $url,
        'tag'       => $clean($c['tag'] ?? '', 30, "Card $no tag"),
        'grade'     => $clean($c['grade'] ?? '', 30, "Card $no curriculum label"),
        'title'     => $clean($c['title'] ?? '', 30, "Card $no title", true),
        'text'      => $clean($c['text'] ?? '', 200, "Card $no text"),
        'feature'   => $clean($c['feature'] ?? '', 40, "Card $no feature"),
        'link_text' => $clean($c['link_text'] ?? '', 20, "Card $no link text"),
    ];
}
if (count($programmes) > 4) $bad('Keep 4 cards at most');

settings_set('home.stem', json_encode([
    'enabled'  => !empty($in['enabled']),
    'label'    => $clean($in['label'] ?? '', 40, 'Label'),
    'heading'  => $heading,
    'tagline'  => $clean($in['tagline'] ?? '', 80, 'Tagline'),
    'text'     => $clean($in['text'] ?? '', 420, 'Paragraph'),
    'show_art' => !empty($in['show_art']),
    'chips'    => $chips,
    'programmes' => $programmes,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
