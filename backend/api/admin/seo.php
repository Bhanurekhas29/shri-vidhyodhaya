<?php
// Admin: read all page SEO details, or save one page
require_once __DIR__ . '/../../init.php';
require_permission('seo-settings');

// Keywords are saved as a JSON list
function keyword_list($value, $max) {
    $list = [];
    foreach (is_array($value) ? $value : [] as $k) {
        $k = mb_substr(clean_text($k), 0, 60);
        if ($k !== '' && !in_array(mb_strtolower($k), array_map('mb_strtolower', $list), true)) $list[] = $k;
    }
    return array_slice($list, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $rows = db()->query('SELECT * FROM seo_pages')->fetchAll();
    $byKey = array_column($rows, null, 'page_key');
    $pages = [];
    foreach (SEO_PAGES as $key => $name) {
        $r = $byKey[$key] ?? [];
        $pages[] = [
            'key'                => $key,
            'name'               => $name,
            'meta_title'         => $r['meta_title'] ?? '',
            'meta_description'   => $r['meta_description'] ?? '',
            'primary_keywords'   => json_decode($r['primary_keywords'] ?? '[]', true) ?: [],
            'secondary_keywords' => json_decode($r['secondary_keywords'] ?? '[]', true) ?: [],
            'seo_content'        => $r['seo_content'] ?? '',
        ];
    }
    respond(['pages' => $pages]);
}

require_method('POST');
$in  = get_input();
$key = $in['key'] ?? '';
if (!isset(SEO_PAGES[$key])) respond(['success' => false, 'message' => 'Unknown page'], 400);

$title = clean_text($in['meta_title'] ?? '');
$desc  = clean_text($in['meta_description'] ?? '');
$content = trim(strip_tags((string) ($in['seo_content'] ?? '')));

// Meta title and meta description are required
$errors = [];
if ($title === '') $errors['meta_title'] = 'Meta title is required';
elseif (mb_strlen($title) > 100) $errors['meta_title'] = 'Meta title is too long (100 characters at most)';
if ($desc === '') $errors['meta_description'] = 'Meta description is required';
elseif (mb_strlen($desc) > 300) $errors['meta_description'] = 'Meta description is too long (300 characters at most)';
if (mb_strlen($content) > 5000) $errors['seo_content'] = 'SEO content is too long (5000 characters at most)';
if ($errors) respond(['success' => false, 'message' => reset($errors), 'errors' => $errors], 400);

db()->prepare('INSERT INTO seo_pages (page_key, meta_title, meta_description, primary_keywords, secondary_keywords, seo_content)
    VALUES (?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description),
    primary_keywords = VALUES(primary_keywords), secondary_keywords = VALUES(secondary_keywords), seo_content = VALUES(seo_content)')
    ->execute([$key, $title, $desc, json_encode(keyword_list($in['primary_keywords'] ?? [], 15), JSON_UNESCAPED_UNICODE), json_encode(keyword_list($in['secondary_keywords'] ?? [], 30), JSON_UNESCAPED_UNICODE), $content]);

respond(['success' => true]);
