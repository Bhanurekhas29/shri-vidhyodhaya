<?php
// Public: content of the About Us page
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';

header('Cache-Control: public, max-age=30');
respond(['hero' => about_hero_get(), 'story' => story_get(), 'leaders' => leaders_get(), 'grow' => grow_get(), 'stem' => stemp_get(), 'video' => vid_get(), 'purpose' => purpose_get(), 'cele' => cele_get(), 'campus' => cloc_get(), 'social' => social_get(), 'cta' => cta_get(), 'vm' => vm_get(), 'form' => aform_get()]);
