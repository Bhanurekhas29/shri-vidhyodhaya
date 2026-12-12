<?php
// Public: Gallery page content
require_once __DIR__ . '/../../init.php';
require_once __DIR__ . '/../../helpers/site.php';

respond(['gallery' => gallery_get()]);
