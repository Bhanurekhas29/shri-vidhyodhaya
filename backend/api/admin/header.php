<?php
// Admin: read or save the website header (top bar, name, menu, button)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';
require_permission('header');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(['header' => header_get(), 'brand' => brand_get()]);
}

require_method('POST');
$in  = get_input();
$bad = function ($msg) { respond(['success' => false, 'message' => $msg], 400); };

$address  = clean_text($in['address'] ?? '');
$phone    = clean_text($in['phone'] ?? '');
$email    = trim($in['email'] ?? '');
$main     = clean_text($in['name_main'] ?? '');
$sub      = clean_text($in['name_sub'] ?? '');
$ctaText  = clean_text($in['cta_text'] ?? '');
$ctaUrl   = trim($in['cta_url'] ?? '');
$topOn    = !empty($in['top_enabled']);
$ctaOn    = !empty($in['cta_enabled']);

if ($main === '' || mb_strlen($main) > 40) $bad('School name needs 1 to 40 characters');
if (mb_strlen($sub) > 50) $bad('Tagline is too long (50 characters at most)');
if (mb_strlen($address) > 200) $bad('Address is too long (200 characters at most)');
if ($phone !== '' && !preg_match('/^[0-9+\-\s()]{7,20}$/', $phone)) $bad('Enter a valid phone number');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $bad('Enter a valid email');
if ($ctaOn) {
    if ($ctaText === '' || mb_strlen($ctaText) > 30) $bad('Button text needs 1 to 30 characters');
    // Link: a page of this site (/about, /#enquiry) or a full https address
    if (!preg_match('~^(/[A-Za-z0-9\-_./#?=&%]*|#[A-Za-z0-9\-_]+|https://[^\s<>"]+)$~', $ctaUrl)) $bad('Button link must start with / or https://');
}

// Menu: the pages are fixed, only label and visibility change
$menu = [];
$byKey = array_column(is_array($in['menu'] ?? null) ? $in['menu'] : [], null, 'key');
foreach (HEADER_MENU as $key => $def) {
    $label = clean_text($byKey[$key]['label'] ?? $def[0]);
    if ($label === '' || mb_strlen($label) > 25) $bad("Menu name for {$def[0]} needs 1 to 25 characters");
    $menu[] = ['key' => $key, 'label' => $label, 'visible' => !empty($byKey[$key]['visible'])];
}
if (!array_filter($menu, fn($m) => $m['visible'])) $bad('Keep at least one menu item visible');

settings_set('header.config', json_encode([
    'top_enabled' => $topOn, 'address' => $address, 'phone' => $phone, 'email' => $email,
    'name_main' => $main, 'name_sub' => $sub, 'menu' => $menu,
    'cta_enabled' => $ctaOn, 'cta_text' => $ctaText, 'cta_url' => $ctaUrl,
], JSON_UNESCAPED_UNICODE));
respond(['success' => true]);
