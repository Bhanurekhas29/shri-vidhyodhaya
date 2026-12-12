<?php
// Public: details the website needs on every page (brand, header and footer)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';

// Short cache so the site stays quick but changes show soon
header('Cache-Control: public, max-age=30');
respond(['brand' => brand_get(), 'header' => header_get(), 'footer' => footer_get(), 'seo' => seo_public(), 'legal' => legal_get(), 'floating' => floating_get()]);
