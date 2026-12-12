<?php
// Admin: read or save the brand details (website name, credit switch)
require_once __DIR__ . '/../../init.php';
require_permission('brand-credit');

const BRAND_FILES = ['header_logo', 'footer_logo', 'favicon'];

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $s = settings_get(['brand.site_name', 'brand.credit_enabled', 'brand.header_logo', 'brand.footer_logo', 'brand.favicon']);
    $out = [
        'site_name'      => $s['brand.site_name'] ?? 'Shri Vidhyodhaya Nursery and Primary School',
        'credit_enabled' => ($s['brand.credit_enabled'] ?? '1') === '1',
    ];
    foreach (BRAND_FILES as $f) $out[$f] = $s["brand.$f"] ? '/media/brand/' . $s["brand.$f"] : '';
    respond($out);
}

require_method('POST');
$in   = get_input();
$name = clean_text($in['site_name'] ?? '');
if (mb_strlen($name) < 2 || mb_strlen($name) > 100) {
    respond(['success' => false, 'message' => 'Website name needs 2 to 100 characters'], 400);
}
settings_set('brand.site_name', $name);
settings_set('brand.credit_enabled', !empty($in['credit_enabled']) ? '1' : '0');
respond(['success' => true]);
