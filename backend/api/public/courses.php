<?php
// Public: everything the Courses page shows (sections are added one by one)
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';

respond(['switcher' => cswitch_get(), 'hero' => chero_get(), 'curriculum' => ccur_get(), 'literacy' => clit_get(), 'math' => cmath_get(), 'explore' => cexp_get(), 'create' => ccre_get(), 'speak' => cspeak_get(), 'achievements' => cach_get(), 'milestones' => cmil_get(), 'admission' => cadm_get(), 'faq' => cfaq_get(), 'hidden' => chidden_get()]);
