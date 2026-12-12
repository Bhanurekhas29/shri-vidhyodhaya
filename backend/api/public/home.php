<?php
// Public: content of the Home page
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';

header('Cache-Control: public, max-age=30');
respond(['hero' => hero_get(), 'announcement' => announcement_get(), 'advantages' => advantages_get(), 'academics' => academics_get(), 'stem' => stem_get(), 'about' => about_get(), 'news' => news_get(), 'beyond' => beyond_get(), 'life' => life_get(), 'campus' => campus_get(), 'champions' => champions_get(), 'testimonials' => testimonials_get(), 'faq' => faq_get(), 'admission' => admission_get(), 'enquiry' => enquiry_form_get(), 'joyful' => joyful_get()]);
