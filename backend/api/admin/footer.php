<?php
// Admin: read or save the website footer
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('footer');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['footer' => footer_get(), 'brand' => brand_get(), 'header' => header_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

// A page of this site (/about, /#enquiry) or a full https address
$linkOk = fn($u) => (bool)preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $u);

$text = function ($key, $max, $label) use ($in, $bad) {
    $v = clean_text($in[$key] ?? '');
    if (mb_strlen($v) > $max) $bad("$label is too long ($max characters at most)");
    return $v;
};

$about    = $text('about', 220, 'About text');
$follow   = $text('follow_text', 220, 'Follow us text');
$address  = $text('address', 200, 'Address');
$phone    = clean_text($in['phone'] ?? '');
$email    = trim($in['email'] ?? '');
$copy     = $text('copyright', 120, 'Copyright text');
$note     = $text('bottom_note', 60, 'Bottom right text');
if ($phone !== '' && !preg_match('/^[0-9+\-\s()]{7,20}$/', $phone)) $bad('Enter a valid phone number');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $bad('Enter a valid email');

// Lists of links (label + url)
$list = function ($key, $max, $name) use ($in, $bad, $linkOk) {
    $out = [];
    foreach (is_array($in[$key] ?? null) ? $in[$key] : [] as $row) {
        $label = clean_text($row['label'] ?? '');
        $url   = trim($row['url'] ?? '');
        if ($label === '' && $url === '') continue;
        if ($label === '' || mb_strlen($label) > 30) $bad("$name: each link needs a name of 1 to 30 characters");
        if (!$linkOk($url)) $bad("$name: link for \"$label\" must start with / or https://");
        $out[] = ['label' => $label, 'url' => $url];
    }
    if (count($out) > $max) $bad("$name: at most $max links");
    return $out;
};
$links  = $list('links', 8, 'Quick links');
$bottom = $list('bottom_links', 4, 'Bottom links');

// Social pages: a title and an optional https link (empty link = hidden on the website)
$socials = [];
foreach (is_array($in['socials'] ?? null) ? $in['socials'] : [] as $row) {
    $label = clean_text($row['label'] ?? '');
    $url   = trim($row['url'] ?? '');
    if ($label === '' && $url === '') continue;
    if ($label === '' || mb_strlen($label) > 30) $bad('Social pages: each link needs a title of 1 to 30 characters');
    if ($url !== '' && !preg_match('~^https://[^\s<>"]+$~', $url)) $bad("Social pages: link for \"$label\" must start with https://");
    $socials[] = ['label' => $label, 'url' => $url];
}
if (count($socials) > 10) $bad('Social pages: at most 10 links');

$hoursOn = !empty($in['hours_enabled']);
$hTitle  = $text('hours_title', 30, 'Hours heading');
$h1      = $text('hours_line1', 60, 'Hours line 1');
$h2      = $text('hours_line2', 60, 'Hours line 2');
if ($hoursOn && $hTitle === '') $bad('Hours box needs a heading');

$tourOn   = !empty($in['tour_enabled']);
$tourText = $text('tour_text', 30, 'Button text');
$tourUrl  = trim($in['tour_url'] ?? '');
if ($tourOn) {
    if ($tourText === '') $bad('Button needs a text');
    if (!$linkOk($tourUrl)) $bad('Button link must start with / or https://');
}

settings_set('footer.config', json_encode([
    'about' => $about, 'links' => $links, 'phone' => $phone, 'email' => $email, 'address' => $address,
    'follow_text' => $follow, 'socials' => $socials,
    'hours_enabled' => $hoursOn, 'hours_title' => $hTitle, 'hours_line1' => $h1, 'hours_line2' => $h2,
    'tour_enabled' => $tourOn, 'tour_text' => $tourText, 'tour_url' => $tourUrl,
    'copyright' => $copy, 'bottom_links' => $bottom, 'bottom_note' => $note,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
