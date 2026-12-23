<?php
// Website details shared by the admin and the public site (header, brand)

// Menu pages: key => [default label, link]
const HEADER_MENU = [
    'home'    => ['Home', '/'],
    'about'   => ['About Us', '/about'],
    'courses' => ['Academics', '/courses'],
    'gallery' => ['Gallery', '/gallery'],
];

// Header values used until the admin saves something
function header_defaults() {
    return [
        'top_enabled' => true,
        'address'     => '12E, Dhanalakshmi Garden, Trichy Main Road, Villupuram, Tamil Nadu',
        'phone'       => '+91 94459 00092',
        'email'       => 'shrividhyodhayaschoolvpm@gmail.com',
        'name_main'   => 'Shri Vidhyodhaya',
        'name_sub'    => 'Nursery & Primary School',
        'menu'        => array_map(fn($k, $v) => ['key' => $k, 'label' => $v[0], 'visible' => true], array_keys(HEADER_MENU), HEADER_MENU),
        'cta_enabled' => true,
        'cta_text'    => 'Admission Enquiry',
        'cta_url'     => '/#enquiry',
    ];
}

// Saved header settings mixed with the defaults
function header_get() {
    $cfg = header_defaults();
    $saved = json_decode(settings_get(['header.config'])['header.config'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved) && $k !== 'menu') $cfg[$k] = $saved[$k];
        }
        // Menu: keep our fixed pages, take label and visibility from the saved copy
        $byKey = array_column(is_array($saved['menu'] ?? null) ? $saved['menu'] : [], null, 'key');
        foreach ($cfg['menu'] as &$item) {
            if (isset($byKey[$item['key']])) {
                $item['label']   = $byKey[$item['key']]['label'] ?? $item['label'];
                $item['visible'] = !empty($byKey[$item['key']]['visible']);
            }
        }
        unset($item);
    }
    foreach ($cfg['menu'] as &$item) $item['url'] = HEADER_MENU[$item['key']][1];
    unset($item);
    return $cfg;
}

// Footer values used until the admin saves something
function footer_defaults() {
    return [
        'about'        => 'Shri Vidhyodhaya Nursery & Primary School in Villupuram: nurturing young minds and building bright futures. A joyful school where curiosity meets compassionate guidance.',
        'links'        => [
            ['label' => 'Home',     'url' => '/'],
            ['label' => 'About Us', 'url' => '/about'],
            ['label' => 'Academics', 'url' => '/courses'],
            ['label' => 'Gallery',  'url' => '/gallery'],
        ],
        'phone'        => '+91 94459 00092',
        'email'        => 'shrividhyodhayaschoolvpm@gmail.com',
        'address'      => '12E, Dhanalakshmi Garden, Trichy Main Road, Villupuram, Tamil Nadu',
        'follow_text'  => 'Stay updated with everyday activities, celebrations and workshops by connecting with our community.',
        // Social pages: a row with an empty link stays in the admin but is hidden on the website
        'socials'      => [
            ['label' => 'Facebook',        'url' => 'https://www.facebook.com/share/1EU5vdkdPH/'],
            ['label' => 'Instagram',       'url' => 'https://www.instagram.com/svnps.vpm/'],
            ['label' => 'YouTube',         'url' => 'https://www.youtube.com/@svnpsvpm'],
            ['label' => 'Google Business', 'url' => ''],
        ],
        'hours_enabled' => true,
        'hours_title'  => 'Campus Hours',
        'hours_line1'  => 'Mon - Fri: 9:00 AM - 4:30 PM',
        'hours_line2'  => 'Saturday & Sunday: Closed',
        'tour_enabled' => true,
        'tour_text'    => 'Book a Campus Tour',
        'tour_url'     => '/#enquiry',
        'copyright'    => 'Shri Vidhyodhaya Nursery & Primary School. All Rights Reserved.',
        'bottom_links' => [['label' => 'Privacy Policy', 'url' => '#privacy'], ['label' => 'Terms of Admission', 'url' => '#terms']],
        'bottom_note'  => 'Villupuram, Tamil Nadu',
    ];
}

// Saved footer settings mixed with the defaults
function footer_get() {
    $cfg = footer_defaults();
    $saved = json_decode(settings_get(['footer.config'])['footer.config'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
        // Footers saved earlier had three fixed links: carry them into the list
        if (!isset($saved['socials'])) {
            foreach (['facebook', 'instagram', 'youtube'] as $i => $k) {
                if (array_key_exists($k, $saved)) $cfg['socials'][$i]['url'] = $saved[$k];
            }
        }
    }
    return $cfg;
}

// Home page hero values used until the admin saves something
function hero_defaults() {
    return [
        'badge'        => 'STEM Powered School',
        'heading'      => 'Give Your Child the | *Power of STEM* | in a True *Paradise of Wisdom.*',
        'text'         => "Shri Vidhyodhaya is a nursery and primary school in Villupuram where STEM-powered education, creative exploration and hands-on learning help young children build curiosity, confidence and a love of learning.",
        'motto_enabled' => true,
        'motto_label'  => 'Official Motto:',
        'motto_text'   => 'Paradise of Wisdom',
        'btn1_text'    => 'Explore Our School',
        'btn1_url'     => '/about',
        'btn2_enabled' => true,
        'btn2_text'    => 'Admission Enquiry',
        'btn2_url'     => '/#enquiry',
        'chips'        => [
            ['icon' => 'leaf', 'text' => 'Caring Learning Environment'],
            ['icon' => 'heart', 'text' => 'Individual Care'],
            ['icon' => 'bulb', 'text' => 'Creative Learning'],
        ],
        'seconds'      => 5,
        'images'       => [
            'library/young-nature-explorers-in-the-garden.webp',
            'library/young-silambam-training-in-the-playground.webp',
            'library/school-building-stem-campus.webp',
        ],
        // Alt text for each slide image, by file name
        'alts'         => [
            'library/young-nature-explorers-in-the-garden.webp' => 'Children in yellow school uniforms exploring plants with a magnifying glass and binoculars beside a Natural Learning chalkboard',
            'library/young-silambam-training-in-the-playground.webp' => 'Young students practising Silambam with wooden sticks in the school ground beside a Silambam Practices banner',
            'library/school-building-stem-campus.webp' => 'Shri Vidhyodhaya Nursery & Primary School building in Villupuram with a colourful striped front and the letters STEM on the wall',
        ],
    ];
}

// Saved hero settings mixed with the defaults. Images become ready-to-use URLs.
function hero_get($urls = true) {
    $cfg = hero_defaults();
    $saved = json_decode(settings_get(['home.hero'])['home.hero'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    // Drop images whose file is gone
    $cfg['images'] = array_values(array_filter($cfg['images'], fn($f) => is_file(MEDIA_PATH . '/' . $f)));
    if ($urls) $cfg['images'] = array_map(fn($f) => ['file' => $f, 'url' => '/media/' . $f, 'alt' => $cfg['alts'][$f] ?? ''], $cfg['images']);
    return $cfg;
}

// Home announcement banner values used until the admin saves something
function announcement_defaults() {
    return [
        'enabled'      => true,
        'pill1'        => 'Admissions Open 2027–2028',
        'pill2'        => 'Joyful Learning Begins Here',
        'heading'      => 'School Admissions *Open Now!*',
        'tagline'      => "Begin Your Child's Joyful Learning Journey with Curiosity, Care & Creative Discovery",
        'text'         => "Welcome your child to Shri Vidhyodhaya, a nursery and primary school in Villupuram. We offer a loving, joyful start to letters, numerals, creative arts and foundational STEM inquiry. Reserve your child's seat for school admission today.",
        'tags'         => ['Pre-KG', 'LKG & UKG', 'Grades 1 to 5'],
        'btn_text'     => 'Enrol Now',
        'btn_url'      => '/#enquiry',
        'call_enabled' => true,
        'call_label'   => 'Call:',
        'call_phone'   => '+91 94459 00092',
        'photo'        => 'library/cheerful-children-with-colourful-learning-toys.webp',
        'photo_alt'    => 'Smiling children playing with colourful learning toys in a bright classroom',
        'photo_caption' => 'Joyful Learning',
    ];
}

// Saved announcement settings mixed with the defaults. The photo becomes a ready-to-use URL.
function announcement_get($url = true) {
    $cfg = announcement_defaults();
    $saved = json_decode(settings_get(['home.announcement'])['home.announcement'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    if ($cfg['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $cfg['photo'])) $cfg['photo'] = '';
    if ($url) $cfg['photo'] = $cfg['photo'] === '' ? null : ['file' => $cfg['photo'], 'url' => '/media/' . $cfg['photo']];
    return $cfg;
}

// Card colours and icons the admin can choose for the Advantages section
const ADV_COLORS = ['pink', 'yellow', 'teal', 'green', 'purple', 'orange', 'blue'];
const ADV_ICONS  = ['leaf', 'book', 'brush', 'heart', 'star', 'shield', 'bulb', 'users', 'bus'];

// Home "Our Advantages" values used until the admin saves something
function advantages_defaults() {
    return [
        'enabled'  => true,
        'label'    => 'Our Advantages',
        'heading'  => '*Why Choose Shri Vidhyodhaya?*',
        'subtitle' => 'A place where curiosity is encouraged, talents are nurtured and little minds are inspired to achieve big things. At Shri Vidhyodhaya, every child gets the opportunity to learn, explore and shine.',
        'btn_text' => 'Learn More',
        'cards'    => [
            ['color' => 'pink',   'icon' => 'leaf',  'photo' => 'library/joyful-kindergarten-block-building-play.webp', 'title' => 'Holistic Development', 'text' => 'A holistic education that supports academic, social, emotional and creative growth through meaningful, activity-based learning.', 'alt' => 'Children building with colourful blocks together on a classroom floor', 'aria' => 'Learn more about holistic development', 'url' => '/about'],
            ['color' => 'yellow', 'icon' => 'book',  'photo' => 'library/storytime-adventures-in-the-classroom.webp', 'title' => 'Innovative Teaching', 'text' => 'Activity-based learning that makes lessons exciting through interactive teaching, hands-on projects and STEM experiences.', 'alt' => 'Teacher in a saree helping a young girl with a book at a classroom desk', 'aria' => 'Learn more about innovative teaching', 'url' => '/courses'],
            ['color' => 'teal',   'icon' => 'brush', 'photo' => 'library/colourful-preschool-craft-activity.webp', 'title' => 'Creative Learning', 'text' => 'Art, craft and hands-on exploration that inspire imagination, curiosity and creativity in every child.', 'alt' => 'Smiling girl showing paint-covered hands beside paints and brushes', 'aria' => 'Learn more about creative learning', 'url' => '/gallery'],
            ['color' => 'green',  'icon' => 'bus',   'photo' => 'library/indian-schoolchildren-with-grade-books.webp', 'title' => 'Transportation', 'text' => 'Safe and convenient school bus transportation for students travelling to our Villupuram campus, making the daily commute easier and more comfortable.', 'alt' => 'Students in uniform boarding a yellow school bus with a teacher and driver', 'aria' => 'Learn more about school transportation', 'url' => '/about'],
        ],
    ];
}

// Saved settings mixed with the defaults. Card photos become ready-to-use URLs.
function advantages_get($url = true) {
    $cfg = advantages_defaults();
    $saved = json_decode(settings_get(['home.advantages'])['home.advantages'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach ($cfg['cards'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Colours the Academics train cars can use
const ACAD_COLORS = ['pink', 'orange', 'green', 'blue', 'purple', 'teal'];

// Home "Our Academics" values used until the admin saves something
function academics_defaults() {
    return [
        'enabled'    => true,
        'label'      => 'Our Academics',
        'heading'    => 'Learning Begins with a *Little Wonder.*',
        'subtitle'   => 'From Pre-KG to LKG, UKG and Grades 1–5, every stage at Shri Vidhyodhaya encourages children to discover new ideas, develop essential skills and grow with confidence.',
        'engine'     => 'Knowledge Express',
        'route_name' => 'Shri Vidhyodhaya',
        'flag'       => 'SVPS',
        'btn_text'   => 'Learn More',
        'cars'       => [
            ['color' => 'pink',   'chip' => 'Early Learning',     'title' => 'Pre-KG',     'photo' => 'library/circle-time-in-preschool.webp', 'text' => 'Preschool learning where children discover the joy of learning through play, exploration and sensory experiences.', 'alt' => 'Young child playing with colourful wooden blocks at a classroom table', 'aria' => 'Learn more about Pre-KG preschool', 'url' => '/courses?class=prekg'],
            ['color' => 'orange', 'chip' => 'Early Development',  'title' => 'LKG',        'photo' => 'library/cheerful-phonics-lesson-with-flashcards.webp', 'text' => 'Kindergarten learning that builds early language, numeracy and social skills through interactive activities.', 'alt' => 'Teacher and young girl looking at picture cards together in a classroom', 'aria' => 'Learn more about LKG kindergarten', 'url' => '/courses?class=lkg'],
            ['color' => 'green',  'chip' => 'Growing Confidence', 'title' => 'UKG',        'photo' => 'library/warm-classroom-reading-lesson.webp', 'text' => 'Upper kindergarten that strengthens foundational knowledge, creativity and confidence before primary school.', 'alt' => 'Girl in a blue apron working on a hands-on activity at a classroom table', 'aria' => 'Learn more about UKG kindergarten', 'url' => '/courses?class=ukg'],
            ['color' => 'blue',   'chip' => 'Primary Education',  'title' => 'Grades 1-5', 'photo' => 'library/life-skills-classroom-learning-activities.webp', 'text' => 'Primary school education that develops academic knowledge, practical skills and critical thinking.', 'alt' => 'Primary students working with science materials at classroom desks', 'aria' => 'Learn more about Grades 1 to 5 primary school', 'url' => '/courses?class=grade'],
        ],
    ];
}

// Saved settings mixed with the defaults. Car photos become ready-to-use URLs.
function academics_get($url = true) {
    $cfg = academics_defaults();
    $saved = json_decode(settings_get(['home.academics'])['home.academics'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach ($cfg['cars'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Colour themes and icons the STEM programme cards can use
const STEM_THEMES = ['yellow', 'blue', 'pink', 'green', 'purple'];
const STEM_ICONS  = ['robot', 'cube', 'flask', 'bulb', 'gear', 'code', 'rocket'];

// Home "STEM Powered School" values used until the admin saves something
function stem_defaults() {
    return [
        'enabled'  => true,
        'label'    => 'STEM Powered School',
        'heading'  => 'Explore the Exciting World of *STEM!*',
        'tagline'  => 'Little Minds. Big Ideas. Endless Discoveries.',
        'text'     => 'At Shri Vidhyodhaya, children discover the exciting world of Science, Technology, Engineering and Mathematics through hands-on activities and experiments. From robotics and coding to 3D printing, our STEM learning experiences encourage young minds to question, create and turn their ideas into reality.',
        'show_art' => true,
        'art_alt'  => 'Illustration of the letters S, T, E and M with cartoon children, an abacus, a robot, a hard hat and drawing tools representing science, technology, engineering and mathematics',
        'chips'    => [
            ['title' => 'Science',     'text' => 'Explore, Experiment & Discover'],
            ['title' => 'Technology',  'text' => 'Robotics, Coding & Digital Logic'],
            ['title' => 'Engineering', 'text' => 'Imagine, Design & Build Big'],
            ['title' => 'Mathematics', 'text' => 'Count, Calculate & Problem Solve'],
        ],
        'programmes' => [
            ['theme' => 'yellow', 'tag' => 'Robotics Lab',   'tag_icon' => 'robot', 'photo' => 'library/young-innovators-coding-together.webp', 'grade' => 'Grade 1-2 Curriculum', 'title' => 'Coding for Kids', 'text' => 'Young innovators explore robotics and coding for kids through hands-on activities that build logical thinking, creativity and problem-solving, as part of the Grade 1–2 curriculum.', 'alt' => 'Five children in yellow uniforms programming a small robot car on a laptop at a table', 'aria' => 'Enquire about coding for kids', 'feature' => 'Interactive Modular Coding', 'feature_icon' => 'code', 'link_text' => 'Enquire', 'url' => '/#enquiry'],
            ['theme' => 'blue',   'tag' => '3D Design Studio', 'tag_icon' => 'cube',  'photo' => 'library/young-inventors-in-the-3d-printing-lab.webp', 'grade' => 'Grade 3-4 Curriculum', 'title' => '3D Printing', 'text' => 'Students discover how digital ideas become real-world creations through an introduction to 3D printing and practical design experiences.', 'alt' => 'Children watching a 3D printer make a pink vase beside printed toys and a laptop showing a 3D design', 'aria' => 'Enquire about 3D printing', 'feature' => 'CAD & Additive Fabrication', 'feature_icon' => 'cube', 'link_text' => 'Enquire', 'url' => '/#enquiry'],
        ],
    ];
}

// Saved settings mixed with the defaults. Programme photos become ready-to-use URLs.
function stem_get($url = true) {
    $cfg = stem_defaults();
    $saved = json_decode(settings_get(['home.stem'])['home.stem'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach ($cfg['programmes'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Home "About Our School" values used until the admin saves something
function about_defaults() {
    return [
        'enabled'  => true,
        'label'    => 'About Our School',
        'heading'  => 'Welcome to *Shri Vidhyodhaya* Nursery & Primary School!',
        'photo'    => 'library/joyful-kindergarten-block-building-play.webp',
        'photo_alt' => 'Children laughing and building with wooden blocks and puzzles around a table in a bright classroom',
        'badge'    => 'Inspiring Minds',
        'text1'    => 'Shri Vidhyodhaya is a nursery and primary school in Villupuram where we believe every child is unique and capable of amazing things. Our caring educational environment encourages children to explore their interests, express their ideas and discover their potential.',
        'text2'    => 'From early childhood education to Grade 5, we focus on building essential skills, nurturing creativity and helping every child grow with confidence through meaningful learning experiences.',
        'btn_text' => 'More About Us',
        'btn_url'  => '/about',
    ];
}

function about_get($url = true) {
    $cfg = about_defaults();
    $saved = json_decode(settings_get(['home.about'])['home.about'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    if ($cfg['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $cfg['photo'])) $cfg['photo'] = '';
    if ($url) $cfg['photo'] = $cfg['photo'] === '' ? null : ['file' => $cfg['photo'], 'url' => '/media/' . $cfg['photo']];
    return $cfg;
}

// Home "School Updates" (Latest News & Events) values used until the admin saves something
const NEWS_THEMES = ['yellow', 'purple', 'green', 'blue', 'pink'];

function news_defaults() {
    return [
        'enabled'  => true,
        'label'    => 'School Updates',
        'heading'  => 'Latest News & Events',
        'text'     => 'Stay connected with workshops, learning initiatives and heartwarming stories from the Shri Vidhyodhaya school community.',
        'btn_text' => 'Read More',
        'items'    => [
            ['theme' => 'yellow', 'tag' => 'Annual STEM Expo', 'title' => 'Innowiz', 'text' => 'Our annual STEM expo showcases student creativity, innovation and hands-on learning through projects and experiments.', 'alt' => 'Students and visitors at project stalls during the Innowiz annual STEM expo', 'aria' => 'Read more about Innowiz, the annual STEM expo', 'photo' => 'library/young-inventors-robotics-fair.webp', 'url' => '/about'],
            ['theme' => 'purple', 'tag' => 'Annual Day Event', 'title' => 'Festora', 'text' => 'Our annual day, celebrating student talent and creative expression through memorable performances.', 'alt' => 'Children in colourful costumes dancing on stage during the Festora annual day', 'aria' => 'Read more about Festora, the annual day', 'photo' => 'library/festora-childrens-annual-day-dance.webp', 'url' => '/about'],
            ['theme' => 'green', 'tag' => 'Sports Day Event', 'title' => 'Velocity', 'text' => 'Our sports day, celebrating energy, participation and sporting spirit through exciting school sports activities.', 'alt' => 'Students in blue sports uniforms running on a track on sports day', 'aria' => 'Read more about Velocity, the sports day', 'photo' => 'library/joyful-school-sports-day-race.webp', 'url' => '/about'],
        ],
    ];
}

function news_get($url = true) {
    $cfg = news_defaults();
    $saved = json_decode(settings_get(['home.news'])['home.news'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach ($cfg['items'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Home "Life Beyond Classrooms" values used until the admin saves something
const BEYOND_THEMES = ['purple', 'orange', 'blue', 'pink', 'green', 'yellow'];
const BEYOND_ICONS  = ['mic', 'talk', 'book', 'craft', 'run', 'music', 'star', 'heart'];

function beyond_defaults() {
    $card = fn($theme, $icon, $photo, $tag, $title, $text, $alt, $aria) => ['theme' => $theme, 'icon' => $icon, 'photo' => $photo, 'tag' => $tag, 'title' => $title, 'text' => $text, 'alt' => $alt, 'aria' => $aria, 'url' => '/courses'];
    return [
        'enabled'  => true,
        'label'    => 'Life Beyond Classrooms',
        'heading'  => 'Discover More Beyond the Classroom',
        'text'     => 'Learning goes beyond textbooks at Shri Vidhyodhaya! Through speaking activities, phonics, creative crafts, Silambam and performing arts, children discover their interests, develop new talents and build confidence.',
        'btn_text' => 'Learn More',
        'cards'    => [
            $card('purple', 'mic',   'library/young-speaker-at-english-competition.webp', 'English Speaking Programme', 'Speak & Shine', 'Encouraging children to express their thoughts, improve communication and build confidence through English speaking activities.', 'Boy speaking into a microphone on stage beside an English Speech Competition board', 'Learn more about Speak & Shine English speaking'),
            $card('orange', 'talk',  'library/young-speaker-at-tamil-competition.webp', 'Tamil Speaking Programme', 'தமிழ் உரைப்போம்', 'Encouraging children to express themselves confidently and develop their Tamil speaking skills through speech activities.', 'Girl giving a Tamil speech into a microphone beside a Tamil speech competition board', 'Learn more about Tamil speaking programme'),
            $card('blue',   'book',  'library/cheerful-phonics-lesson-with-flashcards.webp', 'Building Strong Reading & Language Skills', 'Phonics', 'Introducing children to foundational reading and language skills through engaging, activity-based phonics learning.', 'Teacher showing an apple flashcard to children beside a Phonics chalkboard', 'Learn more about phonics'),
            $card('pink',   'craft', 'library/fun-friday-craft-adventures.webp', 'Weekly Craft Activities to Boost Creativity', 'Fun Friday', 'Every week, children explore their creative side through engaging craft projects and hands-on activities at school.', 'Smiling children holding paper craft lion, butterfly and flower models at a Fun Friday table', 'Learn more about Fun Friday craft activities'),
            $card('green',  'run',   'library/young-silambam-training-in-the-playground.webp', 'Traditional Martial Arts', 'Silambam', 'Encouraging discipline, physical activity and traditional art through Silambam.', 'Boy in white dhoti practising Silambam with a long wooden stick on a grass field', 'Learn more about Silambam'),
            $card('pink',   'music', 'library/colourful-school-performing-arts-ensemble.webp', 'Keyboard & Bharatanatyam', 'Performing Arts', 'Giving children opportunities to explore music, rhythm, movement and creative expression through keyboard and Bharatanatyam.', 'Girl dancing in front of children playing guitar and keyboard beside a Performing Arts board', 'Learn more about performing arts'),
        ],
    ];
}

function beyond_get($url = true) {
    $cfg = beyond_defaults();
    $saved = json_decode(settings_get(['home.beyond'])['home.beyond'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach ($cfg['cards'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Home "Life at Shri Vidhyodhaya" (videos) values used until the admin saves something
const LIFE_THEMES = ['pink', 'orange', 'blue', 'green', 'purple'];

function life_defaults() {
    return [
        'enabled' => true,
        'label'   => 'Life at Shri Vidhyodhaya',
        'heading' => 'Experience the Moments That Make Us *Shine!*',
        'text'    => 'Discover what makes learning at Shri Vidhyodhaya special, from early education and STEM experiences to creative activities that help children develop their interests and abilities.',
        'videos'  => [
            ['theme' => 'pink', 'category' => 'School Life', 'title' => 'Farm Day at School', 'text' => 'Children explore farm life through fun, hands-on activities at our Villupuram campus.', 'headline' => 'Learning Beyond the Classroom', 'detail' => 'Watch our children enjoy Farm Day, where they learn about farm animals and nature through play and hands-on activities.', 'tag' => 'Farm Day', 'alt' => 'Shri Vidhyodhaya children enjoying Farm Day at school, with a play button for the video', 'photo' => 'library/farm-day-celebration-video-cover.webp', 'url' => 'https://youtu.be/Wm5WhhTxyjE'],
            ['theme' => 'orange', 'category' => 'Science & Tech', 'title' => 'STEM in Action', 'text' => 'Hands-on STEM activities help young minds learn safety, science and problem solving.', 'headline' => 'Fire Safety STEM Activity', 'detail' => 'Watch our children learn fire safety through a fun, hands-on STEM activity at Shri Vidhyodhaya.', 'tag' => 'STEM Activity', 'alt' => 'Children learning fire safety in a STEM activity, with a play button for the video', 'photo' => 'library/fire-safety-stem-activity-video-cover.webp', 'url' => 'https://youtu.be/y3KmOAWLzI0'],
            ['theme' => 'green', 'category' => 'Celebrations', 'title' => 'Green Day Celebration', 'text' => 'Children learn about nature and greenery through a joyful Green Day at school.', 'headline' => 'Green Day: Growing Love for Nature', 'detail' => 'Watch our children celebrate Green Day and learn to care for plants, nature and the environment.', 'tag' => 'Green Day', 'alt' => 'Children celebrating Green Day at school, with a play button for the video', 'photo' => 'library/green-day-celebration-video-cover.webp', 'url' => 'https://youtu.be/QBgC7jZmLmw'],
        ],
    ];
}

function life_get($url = true) {
    $cfg = life_defaults();
    $saved = json_decode(settings_get(['home.life'])['home.life'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach ($cfg['videos'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
        $c = video_fix($c, $url);
    }
    unset($c);
    return $cfg;
}

// Home "Our Nurturing Campus" values used until the admin saves something
const CAMPUS_THEMES = ['yellow', 'green', 'blue', 'pink', 'purple'];
const CAMPUS_ICONS  = ['book', 'shield', 'mind', 'heart', 'users', 'star', 'home', 'sun'];

function campus_defaults() {
    return [
        'enabled' => true,
        'label'   => 'Our Nurturing Campus',
        'heading' => 'A Safe Space to *Shine.*',
        'text'    => 'Every child deserves a safe, caring school where they can learn, explore, express themselves and grow with confidence.',
        'tag'     => 'Feature',
        'items'   => [
            ['theme' => 'yellow', 'icon' => 'book',   'title' => 'Modern Learning Environment', 'text' => 'A welcoming, engaging space in our nursery and primary school that makes learning enjoyable and meaningful.'],
            ['theme' => 'green',  'icon' => 'shield', 'title' => 'Safe & Nurturing',            'text' => 'Encouraging children through care, guidance and positive learning experiences on a safe, hygienic campus.'],
            ['theme' => 'blue',   'icon' => 'mind',   'title' => 'Expert Guidance',             'text' => "Supporting every child's development through caring guidance from trained early childhood educators and engaging education."],
        ],
    ];
}

function campus_get() {
    $cfg = campus_defaults();
    $saved = json_decode(settings_get(['home.campus'])['home.campus'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    return $cfg;
}

// Home "Our Little Champions" values used until the admin saves something
const CHAMP_ICONS = ['robot', 'craft', 'heart', 'mic', 'star', 'music', 'run', 'rocket', 'bulb'];

function champions_defaults() {
    return [
        'enabled'  => true,
        'label'    => 'Our Little Champions',
        'heading'  => 'Every Little Achievement *Deserves to Shine!*',
        'text'     => 'Celebrating the creativity, confidence, innovation and wonderful accomplishments of our young learners at Shri Vidhyodhaya. Every little milestone tells a story of curiosity, courage and growth.',
        'btn_text' => 'Discover More',
        'btn_url'  => '/gallery',
        'items'    => [
            ['icon' => 'robot', 'caption' => '3D Printing Innovator', 'alt' => 'Child presenting a 3D printing project at school', 'photo' => 'library/young-inventors-in-the-3d-printing-lab.webp'],
            ['icon' => 'craft', 'caption' => 'Creative Arts Winner',  'alt' => 'Schoolgirl in a navy uniform standing beside a door decorated with a blue flower craft', 'photo' => 'library/creative-kids-painting-stockcake.webp'],
            ['icon' => 'heart', 'caption' => 'STEM Family of the Month',  'alt' => 'Parents and a young boy holding the STEM Family of the Month trophy', 'photo' => 'library/stem-family-of-the-month-award.webp'],
            ['icon' => 'mic',   'caption' => 'Oratory Champion',      'alt' => 'Young girl in a yellow school uniform speaking into a microphone on stage', 'photo' => 'library/little-english-elocution-winner.webp'],
        ],
    ];
}

function champions_get($url = true) {
    $cfg = champions_defaults();
    $saved = json_decode(settings_get(['home.champions'])['home.champions'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach ($cfg['items'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Home "Parent Testimonials" values used until the admin saves something
function testimonials_defaults() {
    return [
        'enabled'    => true,
        'label'      => 'Parent Testimonials',
        'heading'    => 'Happy Parents, *Happy Little* ~Learners.~',
        'text'       => "Every child's journey is special. Hear from the parents who trust us to make their child's early learning experience joyful and meaningful.",
        'card_label' => "A Parent's Experience",
        'card_title' => 'What Parents Say About Us',
        'items'      => [
            ['alt' => 'Smiling mother and young daughter in a school uniform hugging each other', 'photo' => 'library/joyful-mother-and-daughter-embrace.webp', 'stars' => 5, 'name' => 'Karthik', 'role' => 'Parent of a Pre-KG Student', 'quote' => 'Shri Vidhyodhaya has given our child a joyful and welcoming learning environment. We are happy to see our child becoming more confident, curious and excited to go to school every day.'],
            ['alt' => 'Mother, child and teacher together in a classroom', 'photo' => 'library/mother-child-teacher.webp', 'stars' => 5, 'name' => 'Priya', 'role' => 'Parent of a LKG Student', 'quote' => 'The teachers are caring and patient. Our child enjoys the activities and has learned so much in a short time.'],
            ['alt' => 'Smiling schoolgirl in uniform portrait', 'photo' => 'library/smiling-indian-schoolgirl-portrait.webp', 'stars' => 5, 'name' => 'Suresh', 'role' => 'Parent of a Grade 1 Student', 'quote' => 'A safe and happy school with a strong focus on STEM and values. We are very happy with our decision.'],
        ],
    ];
}

function testimonials_get($url = true) {
    $cfg = testimonials_defaults();
    $saved = json_decode(settings_get(['home.testimonials'])['home.testimonials'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach ($cfg['items'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Home "Admissions Open" banner values used until the admin saves something
function admission_defaults() {
    return [
        'enabled'    => true,
        'label'      => 'Admissions Open',
        'heading'    => 'Give Them the *Best Start.*',
        'text'       => 'Every little dream deserves a beautiful beginning. Join Shri Vidhyodhaya, a nursery and primary school in Villupuram, and give your child a joyful journey of learning, discovery and growth.',
        'features'   => ['Nursery to 5th Grade', 'Joyful Activity Curriculum', 'Warm, Caring Mentors'],
        'btn1_text'  => 'Apply Now',
        'btn1_url'   => '/#enquiry',
        'btn2_text'  => 'Explore Our School',
        'btn2_url'   => '/about',
        'photo'      => 'library/graduate-boy-with-diploma-portrait.webp',
        'photo_alt'  => 'Smiling young boy in a graduation cap holding a book, representing admissions open at Shri Vidhyodhaya',
        'float_tag'  => 'Class of Future',
        'bottom_tag' => 'Admissions Open 2027–28',
    ];
}

function admission_get($url = true) {
    $cfg = admission_defaults();
    $saved = json_decode(settings_get(['home.admission'])['home.admission'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    if ($cfg['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $cfg['photo'])) $cfg['photo'] = '';
    if ($url) $cfg['photo'] = $cfg['photo'] === '' ? null : ['file' => $cfg['photo'], 'url' => '/media/' . $cfg['photo']];
    return $cfg;
}

// Home "Admission Enquiry" form section values used until the admin saves something
function enquiry_form_defaults() {
    return [
        'enabled'    => true,
        'pill'       => 'Admissions Open 2027–2028',
        'heading'    => 'Every Great Journey Begins with a First Step.',
        'text'       => 'Give your child a nurturing, joyful environment to explore, learn and grow with confidence. We welcome admission enquiries for Pre-KG, LKG, UKG and Grades 1 to 5 at our Villupuram campus. Contact our team to learn more about the programmes and admission process.',
        'features'   => ['Dedicated, warm, and highly trained early childhood educators', 'Holistic STEM, phonics, and activity-driven curriculum', 'Safe, hygienic, and CCTV-monitored Villupuram campus'],
        'desk_label' => 'Direct Admission Desk',
        'desk_phone' => '+91 94459 00092',
        'form_title' => 'Request Admission Information',
        'form_text'  => 'Complete this brief form and our academic counselling team will reach out with the prospectus and fee structure.',
        'programmes' => ['Pre-KG', 'LKG', 'UKG', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
        'btn_text'   => 'Submit Admission Enquiry',
        'note'       => 'Your contact details are strictly confidential and will only be used for school admission communications.',
        'success'    => 'Thank you! Our admission team will contact you soon.',
    ];
}

function enquiry_form_get() {
    $cfg = enquiry_form_defaults();
    $saved = json_decode(settings_get(['home.enquiry'])['home.enquiry'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    return $cfg;
}

// Floating WhatsApp, call and email buttons
function floating_defaults() {
    return [
        'enabled'      => true,
        'wa_enabled'   => true,
        'call_enabled' => true,
        'mail_enabled' => true,
        'wa_message'   => "Hello Shri Vidhyodhaya! I would like to know about admissions for my child. Child's name: , Class: .",
        'mail_subject' => 'Admission enquiry',
        'mail_body'    => "Hello,

I would like to know about admissions.

Child's name:
Class (Pre-KG / LKG / UKG / Grade):
Parent's name:
Phone number:

Thank you.",
    ];
}

function floating_get() {
    $cfg = floating_defaults();
    $saved = json_decode(settings_get(['site.floating'])['site.floating'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    return $cfg;
}

// Privacy Policy and Terms of Admission pop-ups opened from the footer
function legal_defaults() {
    return [
        'privacy' => [
            'title' => 'Privacy Policy',
            'sections' => [
                ['heading' => 'Information we collect', 'text' => 'When you send an admission enquiry we collect the parent or guardian name, mobile number, the child’s name and age, the programme of interest and any notes you choose to add.'],
                ['heading' => 'How we use it', 'text' => 'Your details are used only to reply to your enquiry and for school admission communications, such as sharing the prospectus and fee structure.'],
                ['heading' => 'Sharing', 'text' => 'We do not sell or share your contact details with third parties. They are seen only by authorised school staff.'],
                ['heading' => 'Contact', 'text' => 'For any question about your details, call +91 94459 00092 or write to shrividhyodhayaschoolvpm@gmail.com.'],
            ],
        ],
        'terms' => [
            'title' => 'Terms of Admission',
            'sections' => [
                ['heading' => 'Enquiry and application', 'text' => 'Submitting the admission enquiry form is a request for information. It does not guarantee a seat.'],
                ['heading' => 'Classes and age', 'text' => 'Admission is offered for Pre-KG, LKG, UKG and Grades 1 to 5. Please contact the admission desk to confirm the age requirement for each class.'],
                ['heading' => 'Fees and documents', 'text' => 'The fee structure and the list of documents needed are shared by our academic counselling team with the prospectus.'],
                ['heading' => 'Seat confirmation', 'text' => 'A seat is confirmed only after the school completes the admission process and the required fees are received.'],
                ['heading' => 'Contact', 'text' => 'Admission desk: +91 94459 00092. Campus hours: Monday to Friday, 9:00 AM to 4:30 PM.'],
            ],
        ],
    ];
}

function legal_get() {
    $cfg = legal_defaults();
    $saved = json_decode(settings_get(['site.legal'])['site.legal'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (isset($saved[$k]) && is_array($saved[$k])) $cfg[$k] = $saved[$k];
        }
    }
    return $cfg;
}

// Thank-you pop-up shown after a parent sends an enquiry (Home and About forms)
function thanks_defaults() {
    return [
        'pill'       => 'Admission enquiry received',
        'heading'    => 'Thank You for Reaching Out!',
        'text'       => 'We have received your enquiry for Shri Vidhyodhaya Nursery and Primary School. Our academic counselling team will contact you within 24 hours to guide you through our curriculum, campus visit and admission process.',
        'ref_label'  => 'Application Reference',
        'ref_prefix' => 'SVNPS',
        'phone'      => '+91 94459 00092',
        'hours'      => 'Mon – Fri: 9:00 AM – 4:30 PM',
        'btn_text'   => 'Explore School Programs',
        'btn_url'    => '/courses',
        'close_text' => 'Close Window',
    ];
}

function thanks_get() {
    $cfg = thanks_defaults();
    $saved = json_decode(settings_get(['site.thanks'])['site.thanks'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    return $cfg;
}

// Home "Joyful Beginnings" closing section values used until the admin saves something
function joyful_defaults() {
    return [
        'enabled'    => true,
        'label'      => 'Joyful Beginnings',
        'heading'    => 'Happy Children, *Bright Futures!*',
        'text'       => 'Every little step leads to a brighter tomorrow. Thank you for being part of our learning journey.',
        'btn_text'   => 'View Photo Gallery',
        'btn_url'    => '/gallery',
        'photo'      => 'library/smiling-girl-in-straw-hat.webp',
        'photo_alt'  => 'Smiling little girl in a sun hat resting her chin on her hands in a garden',
        'show_scene' => true,
    ];
}

function joyful_get($url = true) {
    $cfg = joyful_defaults();
    $saved = json_decode(settings_get(['home.joyful'])['home.joyful'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    if ($cfg['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $cfg['photo'])) $cfg['photo'] = '';
    if ($url) $cfg['photo'] = $cfg['photo'] === '' ? null : ['file' => $cfg['photo'], 'url' => '/media/' . $cfg['photo']];
    return $cfg;
}

// Brand details (name, logos, favicon, credit) with ready-to-use image URLs
function brand_get() {
    $s = settings_get(['brand.site_name', 'brand.credit_enabled', 'brand.header_logo', 'brand.footer_logo', 'brand.favicon']);
    $out = [
        'site_name'      => $s['brand.site_name'] ?? 'Shri Vidhyodhaya Nursery and Primary School',
        'credit_enabled' => ($s['brand.credit_enabled'] ?? '1') === '1',
    ];
    foreach (['header_logo', 'footer_logo', 'favicon'] as $f) {
        $out[$f] = $s["brand.$f"] ? '/media/brand/' . $s["brand.$f"] : '';
    }
    return $out;
}

// ---- About Us page ----

// About hero values used until the admin saves something
function about_hero_defaults() {
    return [
        'welcome'   => 'Welcome to Shri Vidhyodhaya',
        'pill1'     => 'STEM Powered School',
        'pill2'     => 'Paradise of Wisdom',
        'heading'   => 'Shri Vidhyodhaya School: Where Every *Young Mind Shines.*',
        'text'      => 'Shri Vidhyodhaya School is a STEM-powered nursery and primary school in Villupuram. We believe every child has a unique spark, and we nurture curiosity, creativity and confidence through meaningful, activity-based learning that prepares thoughtful, capable and enthusiastic young learners to explore the world.',
        'photo_alt' => 'Smiling boy in a yellow Shri Vidhyodhaya school uniform pointing upward, with a glowing light bulb and a rocket drawn above him, resting his hand on a stack of books',
        'btn1_text' => 'Admission Enquiry',
        'btn1_url'  => '/#enquiry',
        'btn2_text' => 'Explore Our Story',
        'btn2_url'  => '#our-story',
        'chips'     => ['Nurturing Care', 'Play-Based Discovery', 'Lifelong Curiosity'],
        'photo'     => 'library/bright-idea-schoolboy-cutout.webp',
        'rocket'    => 'library/colourful-cartoon-rocket-blastoff.webp',
    ];
}

// Alt text and aria-labels have no admin inputs yet: fill them from the defaults by position
function fill_extras(array $items, array $defaults, array $keys = ['alt', 'aria']) {
    foreach ($items as $i => &$it) {
        foreach ($keys as $k) {
            if (!isset($it[$k]) && isset($defaults[$i][$k])) $it[$k] = $defaults[$i][$k];
        }
    }
    unset($it);
    return $items;
}

// Saved About hero settings mixed with the defaults. Pictures become ready-to-use URLs.
function about_hero_get($url = true) {
    $cfg = about_hero_defaults();
    $saved = json_decode(settings_get(['about.hero'])['about.hero'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach (['photo', 'rocket'] as $k) {
        if ($cfg[$k] !== '' && !is_file(MEDIA_PATH . '/' . $cfg[$k])) $cfg[$k] = '';
        if ($url) $cfg[$k] = $cfg[$k] === '' ? null : ['file' => $cfg[$k], 'url' => '/media/' . $cfg[$k]];
    }
    return $cfg;
}

// About "Our Story" values used until the admin saves something
function story_defaults() {
    return [
        'enabled'     => true,
        'label'       => 'Our Story',
        'heading'     => 'Learning Begins with Curiosity.',
        'tagline'     => "A Place Where Every Child's Journey Matters.",
        'paragraphs'  => [
            'At Shri Vidhyodhaya School in Villupuram, learning is more than acquiring information. We create opportunities for children to ask questions, explore ideas, experiment and express their creativity in a welcoming environment.',
            'Through engaging classroom experiences, hands-on activities and supportive guidance, we encourage children to build confidence, discover their interests and develop a lifelong love of learning.',
        ],
        'photo'       => 'library/warm-classroom-reading-lesson.webp',
        'photo_alt'   => 'Teacher in a saree reading a picture book with a smiling young girl in a yellow uniform at a wooden classroom table',
        'badge_label' => 'Child-Centred',
        'badge_text'  => 'Daily Warmth & Guidance',
    ];
}

// Saved Our Story settings mixed with the defaults. The photo becomes a ready-to-use URL.
function story_get($url = true) {
    $cfg = story_defaults();
    $saved = json_decode(settings_get(['about.story'])['about.story'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    if ($cfg['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $cfg['photo'])) $cfg['photo'] = '';
    if ($url) $cfg['photo'] = $cfg['photo'] === '' ? null : ['file' => $cfg['photo'], 'url' => '/media/' . $cfg['photo']];
    return $cfg;
}

// Bar colours the admin can choose for each leader
const LEADER_COLORS = ['orange', 'teal', 'pink', 'purple', 'blue'];

// About "Our Leadership" values used until the admin saves something
function leaders_defaults() {
    return [
        'enabled'   => true,
        'pill'      => 'Shri Vidhyodhaya Nursery & Primary School',
        'est_label' => '',
        'est_text'  => '',
        'eyebrow'   => 'Our Leadership',
        'heading'   => 'Words from *Our Leaders*',
        'text'      => 'Meet the people whose vision, dedication and commitment guide our school community and inspire every young learner.',
        'chip'      => 'Inspiring Young Minds',
        'leaders'   => [
            ['name' => 'Dr. G. Visvanathan, Ph.D', 'role' => 'Founder · Former Vice Chancellor', 'alt' => 'Portrait of Mrs. S. Meenakshi, Founder of Shri Vidhyodhaya School, in a maroon saree', 'color' => 'teal', 'photo' => 'library/chairman-mr-r-karthikeyan.webp', 'message' => "Education is not merely about acquiring knowledge; it is about nurturing young minds, building strong values, and preparing children to face the future with confidence.\n\nAt Shri Vidhyodhaya Nursery & Primary School, our vision is to create an inspiring learning environment where every child is encouraged to explore, question, discover, and grow. We believe that every child is unique and deserves an education that brings out their individual potential.\n\nWith our commitment to STEM-based education, activity-based learning, creativity, life skills, and moral values, we strive to make learning meaningful, joyful, and relevant to the world around us.\n\nOur motto, \"Paradise of Wisdom,\" reflects our dream of creating a place where knowledge flourishes, curiosity is celebrated, and character is shaped.\n\nWe sincerely thank our parents, teachers, and well-wishers for being part of this journey. Your trust and support inspire us to continually raise the standards of education.\n\nTogether, let us empower every child to dream big, think creatively, and become a responsible global citizen."],
            ['name' => 'G.V. Thiyagarajan, B.E., MBA', 'role' => 'Chairman · GA Educational and Charitable Trust', 'alt' => 'Portrait of G.V. Thiyagarajan, Chairman of Shri Vidhyodhaya School, in a dark suit', 'color' => 'orange', 'photo' => 'library/chairman-mr-r-karthikeyan.webp', 'message' => "At Shri Vidhyodhaya Nursery & Primary School, our commitment is to provide an education that goes beyond textbooks. We believe in nurturing curious minds, encouraging innovation, building character, and developing essential life skills.\n\nThrough STEM-based and activity-oriented learning, we aim to empower every child with the knowledge, confidence, and values needed to succeed in an ever-changing world.\n\nTogether, let us inspire young minds to dream, discover, and achieve."],
        ],
    ];
}

// Saved Our Leadership settings mixed with the defaults. Photos become ready-to-use URLs.
function leaders_get($url = true) {
    $cfg = leaders_defaults();
    $saved = json_decode(settings_get(['about.leaders'])['about.leaders'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    $cfg['leaders'] = fill_extras($cfg['leaders'], leaders_defaults()['leaders'], ['alt']);
    foreach ($cfg['leaders'] as &$l) {
        $l['message'] = $l['message'] ?? '';
        if (($l['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $l['photo'])) $l['photo'] = '';
        if ($url) $l['photo'] = $l['photo'] === '' ? null : ['file' => $l['photo'], 'url' => '/media/' . $l['photo']];
    }
    unset($l);
    return $cfg;
}

// Colours and icons the admin can choose for the About "How We Help Children Grow" cards
const GROW_THEMES = ['pink', 'yellow', 'green', 'teal', 'purple', 'orange', 'blue'];
const GROW_ICONS  = ['flask', 'cube', 'sprout', 'palette', 'spell', 'music', 'book', 'star', 'heart'];

// About "How We Help Children Grow" values used until the admin saves something
function grow_defaults() {
    $c = fn($theme, $icon, $photo, $title, $text, $btn, $alt, $aria) => ['theme' => $theme, 'icon' => $icon, 'photo' => $photo, 'title' => $title, 'text' => $text, 'btn_text' => $btn, 'url' => '/courses', 'alt' => $alt, 'aria' => $aria];
    return [
        'enabled' => true,
        'label'   => 'How We Help Children Grow',
        'heading' => 'Learning That Goes Beyond Books.',
        'text'    => 'Our holistic learning approach at our school in Villupuram combines classroom learning with creativity, exploration and practical activities, making learning meaningful, interactive and relevant to every child\'s development.',
        'cards'   => [
            $c('pink',   'flask',   'library/young-science-explorer-with-colorful-lab-experiments.webp', 'STEM Learning', 'We introduce science, technology, engineering and mathematics through hands-on experiments, robotics and coding activities that build curiosity, creativity and problem-solving skills daily.', 'Explore STEM Learning', 'Group of children in school uniforms watching a small rocket launch from a wet playground', 'Learn about STEM learning at Shri Vidhyodhaya'),
            $c('yellow', 'cube',    'library/numbers-explorer-classroom-fun.webp', 'Activity-Based Learning', 'Our activity-based teaching encourages children to explore, participate and learn by doing, helping them understand new concepts and remember lessons with confidence.', 'Discover Our Activities', 'Boy in a yellow paper hat dressed as a traffic light at a fancy dress competition', 'Discover activity-based learning'),
            $c('green',  'sprout',  'library/life-skills-classroom-learning-activities.webp', 'Life Skills Education', 'We build independence, communication, responsibility and positive everyday habits through meaningful activities that help children become confident, capable and considerate individuals daily.', 'Building Independence', 'Toddler in a school uniform playing with coloured balls in a blue water tub', 'Learn about life skills education'),
            $c('teal',   'palette', 'library/fun-friday-craft-adventures.webp', 'Fun Friday Crafting', 'Every Friday, children explore creative craft projects and hands-on activities that encourage imagination, artistic expression, practical skills and joyful self-expression every week.', 'Explore Creativity', 'Children in school uniforms holding a yellow paper craft bag on Craft Friday', 'Explore Fun Friday creativity'),
            $c('pink',   'spell',   'library/cheerful-phonics-lesson-with-flashcards.webp', 'Phonics & Language Development', 'Interactive phonics activities help children recognise letters, understand sounds, improve pronunciation and build early reading confidence alongside essential communication and language skills.', 'Discover Phonics', 'Teacher showing an apple flashcard to children beside a Phonics chalkboard', 'Discover phonics and language development'),
            $c('teal',   'music',   'library/colourful-school-performing-arts-ensemble.webp', 'Performing Arts & ECA', 'Children discover talents and express themselves through performing arts and extracurricular activities, including Silambam, Keyboard and Bharatanatyam, while building confidence every day.', 'Explore Beyond Classrooms', 'Young girl in a traditional costume speaking beside a Little Stars shine so bright caption', 'Explore activities beyond classrooms'),
        ],
    ];
}

// Saved growth settings mixed with the defaults. Card photos become ready-to-use URLs.
function grow_get($url = true) {
    $cfg = grow_defaults();
    $saved = json_decode(settings_get(['about.grow'])['about.grow'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    $cfg['cards'] = fill_extras($cfg['cards'], grow_defaults()['cards']);
    foreach ($cfg['cards'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Tag colours the admin can choose for the About "STEM Powered School" cards
const STEMP_COLORS = ['pink', 'blue', 'orange', 'green', 'purple', 'yellow'];

// About "STEM Powered School" values used until the admin saves something
function stemp_defaults() {
    $c = fn($color, $photo, $tag, $title, $text, $alt) => ['color' => $color, 'photo' => $photo, 'tag' => $tag, 'title' => $title, 'text' => $text, 'alt' => $alt];
    return [
        'enabled' => true,
        'label'   => 'STEM Powered School • Hands-On Innovation',
        'heading' => 'Where Young Minds Explore, Create & Innovate.',
        'text'    => 'At Shri Vidhyodhaya, our STEM lab for school students opens the door to hands-on learning in science, technology, engineering and mathematics. Through robotics, coding, experiments and 3D printing, children explore new ideas, understand how technology works and develop creativity, logical thinking and problem-solving skills through practical STEM education.',
        'cards'   => [
            $c('pink',   'library/young-innovators-coding-together.webp', 'Grades 1–2 • Core STEM', 'Little Coders, Big Ideas', 'Children begin coding in Grades 1–2 through age-appropriate robotics activities that develop logical thinking, sequencing and problem-solving while introducing how technology works.', 'Young children in yellow uniforms programming a small robot car on a laptop beside a Robotics and Coding board'),
            $c('blue',   'library/young-inventors-in-the-3d-printing-lab.webp', 'Grades 3–4 • Core STEM', 'Imagine It. Design It. Create It.', 'At our STEM lab, children explore 3D printing, turning digital designs into real objects while developing creativity, spatial thinking and problem-solving skills.', 'Children watching a 3D printer make a pink vase beside printed toys and a laptop showing a 3D design'),
            $c('orange', 'library/fun-friday-craft-adventures.webp', 'Weekly Creative Workshop', 'Creativity Comes to Life', 'Every Friday, children turn imagination into colourful craft projects through hands-on activities that nurture artistic expression, practical skills and new creative ideas.', 'Smiling children holding paper craft lion and flower models in front of a Fun Friday chalkboard'),
            $c('green',  'library/stem-family-of-the-month-award.webp', 'Monthly Family Recognition', 'Learning Together, Growing Together', 'Our STEM Family of the Month celebrates families who encourage curiosity, creativity and learning, recognising parents’ role in supporting children’s STEM journey.', 'Parents and a young boy holding the STEM Family of the Month trophy in front of a school backdrop'),
        ],
    ];
}

// Saved STEM settings mixed with the defaults. Card photos become ready-to-use URLs.
function stemp_get($url = true) {
    $cfg = stemp_defaults();
    $saved = json_decode(settings_get(['about.stem'])['about.stem'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    $cfg['cards'] = fill_extras($cfg['cards'], stemp_defaults()['cards']);
    foreach ($cfg['cards'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// About "See the Magic of Learning" (campus videos) values used until the admin saves something
function vid_defaults() {
    $v = fn($color, $photo, $tag, $title, $text, $alt) => ['color' => $color, 'photo' => $photo, 'tag' => $tag, 'title' => $title, 'text' => $text, 'url' => '', 'alt' => $alt];
    return [
        'enabled' => true,
        'label'   => 'Explore Our School',
        'heading' => 'See the *Magic of Learning* in Action!',
        'text'    => 'Every corner of Shri Vidhyodhaya is filled with curiosity, creativity and discovery. Explore our learning spaces, experience our students\' exciting projects and discover the wonderful moments happening beyond the classroom.',
        'main'    => [
            'photo'    => 'library/smart-banner-min.webp',
            'url'      => '',
            'badge'    => 'Campus Tour • 4K HD',
            'eyebrow'  => 'Featured Campus Showcase',
            'title'    => 'Discover Our School & Infrastructure',
            'text'     => 'Take a closer look at our vibrant Villupuram campus, welcoming classrooms and learning spaces, and the environment where young minds grow.',
            'alt'      => 'Shri Vidhyodhaya Nursery & Primary School building in Villupuram with a colourful striped front, with a play button for the campus tour video',
            'duration' => '2:45 min',
        ],
        'videos'  => [
            $v('blue',   'library/young-inventors-in-the-3d-printing-lab.webp', 'STEM & Robotics', 'Little Innovators – 3D Printing & Robotics', 'Discover how our young learners turn imaginative ideas into creative STEM projects through hands-on activities.', 'Teacher helping young students with a laptop and small robot at a STEM activity table'),
            $v('pink',   'library/fun-friday-craft-adventures.webp', 'Fun Friday Crafts', 'Creative Hands, Wonderful Creations', 'Explore the colourful world of student creativity through fun craft activities, hands-on projects and artistic expression.', 'Children in yellow uniforms looking at a laptop beside a 3D printer making a pink vase'),
            $v('orange', 'library/young-inventors-robotics-fair.webp', 'Innowiz Expo', 'Innovation Comes Alive – STEM Projects', 'Experience our students presenting exciting STEM projects, creative experiments and innovative ideas.', 'Children in yellow uniforms working with a laptop and robot car beside a Robotics and Coding sign'),
        ],
    ];
}

// Saved video settings mixed with the defaults. Photos become ready-to-use URLs.
function vid_get($url = true) {
    $cfg = vid_defaults();
    $saved = json_decode(settings_get(['about.video'])['about.video'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    $fix = function ($c) use ($url) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
        return video_fix($c, $url);
    };
    $d = vid_defaults();
    if (!isset($cfg['main']['alt']) && isset($d['main']['alt'])) $cfg['main']['alt'] = $d['main']['alt'];
    $cfg['videos'] = fill_extras($cfg['videos'], $d['videos'], ['alt']);
    $cfg['main'] = $fix($cfg['main']);
    $cfg['videos'] = array_map($fix, $cfg['videos']);
    return $cfg;
}

// Icons the admin can choose for the About "Our Purpose" items (colours reuse STEMP_COLORS)
const PURP_ICONS = ['bulb', 'compass', 'hand', 'book', 'star', 'heart'];

// About "Our Purpose" values used until the admin saves something
function purpose_defaults() {
    $i = fn($color, $icon, $title, $text) => ['color' => $color, 'icon' => $icon, 'title' => $title, 'text' => $text];
    return [
        'enabled'     => true,
        'pill_script' => 'Who we are',
        'pill'        => 'Our Purpose',
        'heading'     => 'Guiding Every Child Towards a *Brighter Future.*',
        'text'        => 'Our holistic education approach rests on one belief: every child deserves an environment where curiosity is encouraged, potential is nurtured and every little achievement is celebrated.',
        'photo_alt'   => 'Smiling teacher in a saree helping a young girl in a school uniform build with colourful wooden puzzle blocks at a table',
        'photo'       => 'library/joyful-kindergarten-block-building-play.webp',
        'items'       => [
            $i('yellow', 'bulb',    'Our Vision', 'To create a world of wisdom for the children by nurturing them on how to implement their gained knowledge.'),
            $i('pink',   'compass', 'Our Mission', 'We are committed to providing a meaningful, child-centred, activity-based STEM curriculum that builds cognitive, intellectual, social and emotional skills, creating confidence in each child to apply their thoughts and achieve excellence in a dynamic global community.'),
            $i('pink',   'hand',    'Child-Centred Learning', 'We value every child’s interests, abilities and learning pace, offering opportunities to explore ideas, discover strengths and grow with confidence every day.'),
            $i('blue',   'book',    'Through Experience', 'We connect classroom knowledge with the world through hands-on activities, creative exploration and experiences that make learning meaningful and memorable every day.'),
        ],
    ];
}

// Saved Our Purpose settings mixed with the defaults. The photo becomes a ready-to-use URL.
function purpose_get($url = true) {
    $cfg = purpose_defaults();
    $saved = json_decode(settings_get(['about.purpose'])['about.purpose'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    if ($cfg['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $cfg['photo'])) $cfg['photo'] = '';
    if ($url) $cfg['photo'] = $cfg['photo'] === '' ? null : ['file' => $cfg['photo'], 'url' => '/media/' . $cfg['photo']];
    return $cfg;
}

// About "Life & Celebrations" values used until the admin saves something (colours reuse STEMP_COLORS)
function cele_defaults() {
    $c = fn($color, $photo, $tag, $title, $sub, $text, $alt) => ['color' => $color, 'photo' => $photo, 'tag' => $tag, 'title' => $title, 'subtitle' => $sub, 'text' => $text, 'alt' => $alt];
    return [
        'enabled'      => true,
        'label'        => 'Life & Celebrations at Shri Vidhyodhaya',
        'heading'      => 'Beyond the Classroom, *Beyond Expectations.*',
        'text'         => 'As a school with extracurricular activities and celebrations, we create events where children explore their abilities and make wonderful memories. Through celebrations, sports and creative events, children discover their talents, build teamwork and create wonderful memories beyond the classroom.',
        'cards'        => [
            $c('pink',   'library/young-inventors-robotics-fair.webp', 'STEM Expo', 'Innowiz', 'Annual STEM Expo', 'A celebration of innovation, creativity and scientific exploration where students showcase STEM projects, experiments and innovative ideas.', 'Students at a STEM expo working with a laptop and a small robot car, with a visiting parent beside them'),
            $c('blue',   'library/joyful-school-sports-day-race.webp', 'Sports Day', 'Velocity', 'Sports Day Event', 'An exciting celebration of energy, teamwork, participation and sporting spirit, encouraging children to stay active and enjoy physical challenges.', 'Smiling girl in a yellow sports uniform running with classmates on a sports day track'),
            $c('orange', 'library/festora-childrens-annual-day-dance.webp', 'Annual Day', 'Festora', 'Annual Day Event', 'A colourful celebration of talent, culture and creativity through student performances, dance, music and stage activities.', 'Girls in bright Bharatanatyam costumes dancing in front of a Festora Annual Day backdrop'),
        ],
        'ribbon_bold'  => 'Shri Vidhyodhaya',
        'ribbon_text'  => 'Where Curiosity Meets Confidence & Everyday Celebrations',
    ];
}

// Saved Life & Celebrations settings mixed with the defaults. Card photos become ready-to-use URLs.
function cele_get($url = true) {
    $cfg = cele_defaults();
    $saved = json_decode(settings_get(['about.cele'])['about.cele'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    $cfg['cards'] = fill_extras($cfg['cards'], cele_defaults()['cards'], ['alt']);
    foreach ($cfg['cards'] as &$c) {
        if (($c['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = ($c['photo'] ?? '') === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Defaults for the About page "Campus Location" section
function cloc_defaults() {
    return [
        'enabled'    => true,
        'label'      => 'Visit Our Campus',
        'heading'    => 'Find Us & *Visit Our School* in Villupuram',
        'text'       => 'We would love to welcome you to Shri Vidhyodhaya Nursery & Primary School. Visit our school in Villupuram and experience our joyful learning environment first-hand.',
        'map_title'  => 'Map showing the location of Shri Vidhyodhaya Nursery & Primary School in Villupuram',
        'addr_title' => 'Campus Address',
        'address'    => '12E, Dhanalakshmi Garden, Trichy Trunk Road, Villupuram – 605602, Tamil Nadu, India.',
        'hours_title'=> 'Campus Hours',
        'hours'      => 'Monday – Friday: 9:00 AM – 4:30 PM',
        'hours_note' => 'Saturday & Sunday: Closed',
        'land_title' => 'Key Landmark',
        'landmark'   => 'Near Main Traffic Signal',
        'brand_name' => 'Shri Vidhyodhaya',
        'brand_tag'  => 'Paradise of Wisdom',
        'map_embed'  => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.514395097491!2d79.4849558!3d11.938845199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5357a664a664df%3A0x92f89ad24434489e!2sShri%20Vidhyodhaya%20Nursery%20and%20primary%20school!5e0!3m2!1sen!2sin!4v1796878411544!5m2!1sen!2sin',
        'map_card_title' => 'Shri Vidhyodhaya Campus',
        'map_card_text'  => 'Interactive Campus Visits & Tours Available',
        'btn_text'   => 'Get Directions via Google Maps',
        'map_url'    => 'https://www.google.com/maps/search/?api=1&query=11.9388452%2C79.4849558',
        'map_query'  => 'Dhanalakshmi Garden, Trichy Main Road, Villupuram, Tamil Nadu',
    ];
}

// Saved Campus Location settings mixed with the defaults
function cloc_get() {
    $cfg = cloc_defaults();
    $saved = json_decode(settings_get(["about.location"])["about.location"] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    return $cfg;
}

// Defaults for the About page "Campus Stories & Social" section
function social_defaults() {
    return [
        'enabled'   => true,
        'label'     => 'Campus Stories & Social',
        'heading'   => 'Stay Connected With Our STEM Journey!',
        'text'      => "Discover our students' creativity, 3D printing experiences and exciting learning activities through our official social media updates.",
        'hashtags'  => ['FutureIs3DPrintedHere', '3DPrinting', 'STEMPoweredSchool', 'ShriVidhyodhaya', 'ParadiseOfWisdom', 'AdmissionsOpen2027'],
        'btn1_text' => 'Watch Reel on Instagram',
        'btn1_url'  => 'https://www.instagram.com/svnps.vpm/',
        'btn2_text' => 'Visit Our Homepage',
        'btn2_url'  => '/',
        'handle'    => '@svnps.vpm',
        'handle_note' => 'Official Instagram Channel • Daily Stories & Updates',
        'body'      => 'Experience the joy of experiential learning! Our featured reel shows young learners experimenting with 3D design software and celebrating their first printed creations.',
        'photo_alt' => 'Students working with 3D design software and a 3D printer in a school lab, shown as an Instagram reel thumbnail with a play button',
        'caption'   => 'Future is 3D Printed Here! Watch our little engineers design the future.',
        'reel_url'  => 'https://www.instagram.com/svnps.vpm/',
        'photo'     => 'library/young-inventors-in-the-3d-printing-lab.webp',
    ];
}

// Saved Social section settings mixed with the defaults; the photo becomes a ready-to-use URL
function social_get($url = true) {
    $cfg = social_defaults();
    $saved = json_decode(settings_get(['about.social'])['about.social'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    if ($cfg['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $cfg['photo'])) $cfg['photo'] = '';
    if ($url) $cfg['photo'] = $cfg['photo'] === '' ? null : ['file' => $cfg['photo'], 'url' => '/media/' . $cfg['photo']];
    return $cfg;
}

// Courses page: the four classes. The keys are fixed, the names can be changed in the admin.
const COURSE_CLASSES = ['prekg' => 'Pre-KG', 'lkg' => 'LKG', 'ukg' => 'UKG', 'grade' => 'Grade 1–5'];

// Defaults for the Courses "programme switcher" (heading and class tabs)
function cswitch_defaults() {
    $tabs = [];
    foreach (COURSE_CLASSES as $key => $label) $tabs[] = ['key' => $key, 'label' => $label, 'enabled' => true];
    return [
        'enabled' => true,
        'label'   => 'Our Academic Programmes',
        'heading' => 'Discover the *Joy of Learning.*',
        'text'    => 'Every child has a unique learning journey. Explore our age-appropriate programmes designed to nurture curiosity, creativity, confidence and a lifelong love of learning.',
        'tabs'    => $tabs,
    ];
}

// Saved switcher settings mixed with the defaults. Every class always stays in the list.
function cswitch_get() {
    $cfg = cswitch_defaults();
    $saved = json_decode(settings_get(['courses.switcher'])['courses.switcher'] ?? '', true);
    if (is_array($saved)) {
        foreach (['enabled', 'label', 'heading', 'text'] as $k) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
        foreach ($cfg['tabs'] as &$t) {
            foreach ($saved['tabs'] ?? [] as $s) {
                if (($s['key'] ?? '') === $t['key']) {
                    $t['label'] = $s['label'] ?? $t['label'];
                    $t['enabled'] = !empty($s['enabled']);
                }
            }
        }
        unset($t);
    }
    return $cfg;
}

// Icon names for the small feature cards on the Courses pages
const COURSE_ICONS = ['leaf', 'alphabet', 'numbers', 'palette', 'book', 'shapes', 'star', 'heart', 'bulb', 'music', 'sun', 'flask', 'globe'];

// Defaults for the Courses "class hero": one set of content for every class
function chero_defaults() {
    $c = fn($pill, $heading, $tag, $text, $f, $photo, $age, $b1 = 'Discover Our Learning Journey', $alt = '') => [
        'pill' => $pill, 'heading' => $heading, 'tagline' => $tag, 'text' => $text,
        'btn1_text' => $b1, 'btn1_url' => '#curriculum',
        'btn2_text' => 'Admission Enquiry', 'btn2_url' => '/#enquiry',
        'features' => array_map(fn($x) => ['icon' => $x[0], 'text' => $x[1]], $f),
        'photo' => $photo, 'photo_alt' => $alt, 'age_badge' => $age, 'open_badge' => 'Admissions Open 2027–28',
    ];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $c('Welcome to Pre-KG', 'Welcome to the *Magical World of Pre-KG!*', 'Little Steps, Big Discoveries.',
                'Early childhood is a time of wonder, exploration and rapid growth. At Shri Vidhyodhaya, our Pre-KG programme in Villupuram introduces young learners to joyful preschool experiences through play, creativity and exploration, helping them develop essential early learning skills and build a strong foundation for their educational journey.',
                [['star', 'Play-Based Learning'], ['heart', 'Nurturing Care'], ['sun', 'Safe & Supportive Environment']],
                'library/cheerful-children-with-colourful-learning-toys.webp', 'Ages 2.5 – 3.5 Years', 'Explore Pre-KG', 'Two smiling children in yellow school uniforms resting their chins on their hands among colourful stacking rings, pencils and an abacus'),
            'lkg' => $c('Welcome to LKG • Lower Kindergarten', 'Little Steps, *Big Discoveries!*', 'Where Curiosity Blossoms Every Day.',
                'Welcome to Shri Vidhyodhaya, where curiosity blossoms and every day brings exciting opportunities to learn, play and grow. Our LKG classes in Villupuram use colourful activities, joyful exploration and nurturing guidance to help children build the essential foundations for lifelong learning.',
                [['alphabet', 'Alphabet & Phonics Foundations'], ['numbers', 'Numeracy & Shapes'], ['palette', 'Joyful Creative Expression']],
                'library/happy-boy-learning-with-abacus.webp', 'Ages 3.5 – 4.5 Years', 'Discover Our Learning Journey', 'Smiling boy in a yellow school uniform counting beads on a colourful abacus beside stacking rings, number blocks and coloured pencils'),
            'ukg' => $c('Welcome to UKG • Upper Kindergarten', 'Leaping Forward, *Shining Bright!*', 'Where Curiosity Meets Confidence & Primary School Readiness',
                'Welcome to Shri Vidhyodhaya in Villupuram! Class UKG is designed for children aged 4.5 to 5.5 years, and our programme nurtures confident thinkers, enthusiastic readers and creative problem-solvers. Through phonics, early numeracy, hands-on discovery and expressive arts, children build the skills and confidence needed for Grade 1.',
                [['book', 'Advanced Phonics & Reading'], ['numbers', 'Numeracy & Mental Math'], ['flask', 'Early Science & STEM Inquiry']],
                'library/young-science-explorer-with-colorful-lab-experiments.webp', 'Ages 4.5 – 5.5 Years', 'Explore UKG Curriculum', 'Smiling boy in a white lab coat and safety goggles holding a flask of blue liquid, beside a microscope, test tubes and a Science book'),
            'grade' => $c('Welcome to Primary School • Grades 1 to 5', 'Nurturing Young Innovators, *Inspiring Excellence!*', 'Where Strong Academics Meet Hands-On STEM Learning & Character Building',
                'Shri Vidhyodhaya is a primary school in Villupuram, with primary classes from Grade 1 to Grade 5. Through activity-based learning, hands-on STEM and coding activities, English and Tamil communication and creative arts, children grow into confident, curious and independent learners.',
                [['bulb', 'Classes 1–2: Robot Coding & Early Logic'], ['shapes', 'Grades 3–4: 3D Printing & Additive CAD'], ['flask', 'Grade 5: Advanced Robotics & INNOWIZ Expo']],
                'library/cheerful-schoolchildren-with-books.webp', 'Ages 5.5 – 10 Years', 'Explore Primary Curriculum', 'Two smiling children in yellow school uniforms with backpacks, the boy giving a thumbs up and holding a blue Grade 1–5 book, the girl holding a stack of books'),
        ],
    ];
}

// Saved class-hero settings mixed with the defaults. Missing photo files are dropped; photos become URLs.
function chero_get($url = true) {
    $cfg = chero_defaults();
    $saved = json_decode(settings_get(['courses.hero'])['courses.hero'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    foreach ($cfg['classes'] as &$c) {
        if ($c['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = $c['photo'] === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Card colours for the Courses curriculum cards
const COURSE_COLORS = ['purple', 'gold', 'green', 'teal', 'pink', 'navy'];

// Defaults for the Courses "core curriculum": a heading and coloured cards for every class
function ccur_defaults() {
    $card = fn($color, $icon, $photo, $title, $text, $tag, $alt = '') => ['color' => $color, 'icon' => $icon, 'photo' => 'library/' . $photo . '.webp', 'title' => $title, 'text' => $text, 'tag' => $tag, 'alt' => $alt];
    $cls = fn($pill, $heading, $text, $cards) => ['pill' => $pill, 'heading' => $heading, 'text' => $text, 'cards' => $cards];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $cls('Growing & Discovering', 'Every Day is a *New Adventure!*',
                'Our Pre-KG activities encourage children to explore their surroundings, build friendships, express their creativity and develop early learning skills through enjoyable experiences and learning through play.', [
                $card('gold', 'sun', 'young-nature-explorers-in-the-garden', 'Activity-Based Learning', 'Interactive flashcards, group games and multisensory puzzles are Pre-KG learning activities that help little learners understand concepts through direct, joyful participation.', 'Hands-on Joy', 'Children in yellow uniforms exploring plants with a magnifying glass and binoculars beside a Natural Learning chalkboard'),
                $card('navy', 'palette', 'colourful-preschool-craft-activity', 'Little Hands, Big Creativity', 'Our children explore their imagination through fun, hands-on activities like paper crafts, cutting, colouring and pasting, building early fine motor skills.', 'Creative Expression', 'Teacher and children in yellow uniforms making paper crafts at a table beneath a Craft Activity sign'),
                $card('green', 'heart', 'life-skills-classroom-learning-activities', 'Life Skills Education', 'Building self-reliance, table etiquette, sharing habits, packing belongings and gentle daily hygiene under warm teacher guidance, an important part of early childhood development.', 'Independence', 'Teacher helping children practise life skills such as pouring and folding clothes beneath a Life Skill Education sign'),
                $card('pink', 'book', 'circle-time-in-preschool', 'Smart Classroom', 'Engaging audiovisual storytelling, animated phonetic rhymes and interactive smart screens bring lessons vibrantly alive for our youngest learners in preschool.', 'Visual Learning', 'Teacher and seated children in a circle beside an alphabet and days-of-the-week wall chart'),
                $card('navy', 'shapes', 'warm-classroom-reading-lesson', 'Safe & Supportive Environment', 'Child-safe rounded furniture, hygienic play facilities, CCTV monitoring and affectionate care from caring teachers help the school feel welcoming and comfortable.', 'Child-Safe Campus', 'Teacher in a saree reading a picture book with a young girl in a yellow uniform at a wooden table'),
                $card('teal', 'flask', 'young-innovators-coding-together', 'STEM Learning', 'These early childhood STEM activities introduce tactile exploration, early science ideas, basic patterns and geometric construction in a fun, exploratory way.', 'Curiosity & Logic', 'Children in yellow uniforms working with a small robot car and building toys at a table beside a Robotics and Coding sign'),
            ]),
            'lkg' => $cls('Core LKG Curriculum', 'Building Bright Minds, One Little Step at a Time',
                'Our LKG learning activities introduce children to letters, sounds, numbers, colours and everyday discoveries through playful, hands-on activities. This activity-based learning for LKG children encourages curiosity, confidence and a love of learning.', [
                $card('purple', 'alphabet', 'warm-classroom-reading-lesson', 'Alphabet Adventures', 'Children explore alphabet recognition through pictures, songs and playful activities that strengthen visual and auditory memory.', 'Letter Recognition', 'Teacher in a saree reading an alphabet book with a young girl in a yellow uniform at a classroom table'),
                $card('gold', 'music', 'cheerful-phonics-lesson-with-flashcards', 'Phonics Fun', 'Rhymes, listening games and familiar words help children recognise beginning sounds and develop early pronunciation skills.', 'Sound Awareness', 'Teacher showing an apple flashcard to children seated around a table beside a Phonics chalkboard'),
                $card('green', 'numbers', 'numbers-explorer-classroom-fun', 'Number Explorers', 'Counting with toys, everyday objects and interactive games helps children understand numbers and quantities.', 'Early Math', 'Smiling girl holding a red number five and a magnifying glass beside a Numbers Explorer chalkboard, with counting beads and number blocks'),
                $card('teal', 'shapes', 'learning-shapes-and-colours-together', 'Shapes & Colours', 'Sorting activities, geometric puzzles and everyday exploration help children recognise colours, shapes and patterns.', 'Spatial Skills', 'Girl holding a red circle and a yellow triangle beside a Shapes and Colours chalkboard, with shape puzzles and cards on the table'),
                $card('pink', 'palette', 'creative-kids-painting-stockcake', 'Little Creative Minds', 'Drawing, colouring and simple crafts encourage imagination and give children opportunities to express their creativity.', 'Imagination', 'Children in aprons finger painting on a large colourful canvas'),
                $card('navy', 'heart', 'joyful-kindergarten-block-building-play', 'Learning Together', 'Group games, circle time and simple collaborative activities help children develop sharing habits, friendships and teamwork.', 'Social Empathy', 'Smiling children building a tower with colourful wooden blocks together at a table'),
            ]),
            'ukg' => $cls('Core UKG Curriculum', 'Building Confident Thinkers & Independent Learners',
                'Our UKG programme bridges early childhood learning and primary education through phonics, reading, mathematical thinking, hands-on exploration and creative activities. Each experience encourages children to become curious, confident and increasingly independent learners.', [
                $card('purple', 'book', 'how-to-teach-reading', 'Advanced Literacy & Phonics', 'Children progress from basic phonics to blending, vowel digraphs, early sentence writing and decodable stories, developing confidence in reading.', 'Phonics Fluency', 'Teacher reading a picture book to young children seated around her on a classroom floor'),
                $card('gold', 'numbers', 'colourful-wooden-toy-abacus', 'Numbers, Operations & Logic', 'Children explore addition, subtraction, number bonds up to 20, skip counting by 2s, 5s and 10s, and simple number patterns.', 'Mental Math Bonds', 'Colourful wooden abacus with rows of red, yellow, blue, green and purple beads'),
                $card('green', 'flask', 'young-nature-explorers-in-the-garden', 'Junior STEM & Inquiry', 'Hands-on activities such as observation, plant germination, sink-or-float experiments and shadow exploration encourage early scientific thinking.', 'Scientific Exploration', 'Children in yellow uniforms exploring plants with a magnifying glass and binoculars beside a Natural Learning chalkboard'),
                $card('teal', 'shapes', 'colourful-3d-geometry-tools-set', 'Spatial Geometry & Measure', 'Children compare heights and weights, identify 2D shapes and 3D solids, and explore time, calendars and weather through everyday activities.', 'Spatial Reasoning', 'Colourful geometry set with a protractor, set square, compass, cubes, a pyramid and a sphere'),
                $card('pink', 'music', 'festora-childrens-annual-day-dance', 'Creative Arts & Performance', 'Drawing, watercolour painting, drama, role play, music and rhythm give children opportunities to express their ideas and creativity.', 'Expressive Arts', 'Children in bright traditional costumes dancing on stage in front of a Festora Annual Day Celebration backdrop'),
                $card('navy', 'heart', 'young-leaders-making-a-difference', 'Social Responsibility & Leadership', 'Group activities, classroom responsibilities, sharing and caring for others help children develop cooperation, confidence and a sense of responsibility.', 'Character & Values', 'Children watering a plant beside a Be Responsible chalkboard, with badges for care for our environment, help others and work together'),
            ]),
            'grade' => $cls('6 Pillars of Grade 1–5 Mastery', 'Six Ways Our Primary Classes Build Confident, Independent Learners',
                'Our primary classes 1 to 5 combine hands-on learning with strong foundations in maths, languages, STEM, creative arts and sport. Each pillar supports holistic learning and development, along with school activities beyond the classroom such as Silambam, athletics, music and dance.', [
                $card('purple', 'flask', 'stem-workshops-for-any-location-2245qfab', 'STEM, 3D Printing & Coding', 'Hands-on STEM learning for young learners builds step by step over five years: robot coding in Classes 1–2, 3D modelling and printing in Grades 3–4, and circuits with the INNOWIZ expo in Grade 5.', 'Explore STEM Activities', 'Two children building a structure from paper cups and craft materials at a classroom table'),
                $card('gold', 'numbers', 'joyful-maths-girl-on-a-glossy-m', 'Mathematical Thinking & Problem Solving', 'Math activities for primary students go beyond rote learning. Children visualise shapes, solve multi-step word problems, build mental arithmetic speed and learn everyday money skills.', 'Explore Maths Activities', 'Cartoon girl in a yellow bow sitting on a large red letter M and reading a maths book'),
                $card('green', 'globe', 'young-speaker-at-english-competition', 'Multilingual Literacy & Oratory', 'Children become confident communicators in English and Tamil through debate, speech and expressive writing.', 'Discover Oratory', 'Boy in a yellow school uniform speaking into a microphone on stage beside an English Speech Competition board'),
                $card('teal', 'sun', 'usi-article-0426-gardening', 'Environmental & Social Inquiry', 'Children learn about plants in the campus eco-garden, explore maps, geography and local history, and take part in community conservation activities.', 'Eco Initiatives', 'Two children tending a raised vegetable garden bed, one holding freshly picked root vegetables'),
                $card('pink', 'palette', 'young-stars-performing-arts-showcase', 'Creative Arts & Cultural Expression', 'Bharatanatyam, Carnatic music, stage drama and visual arts give children many ways to express themselves and enjoy their cultural heritage.', 'Arts & Music', 'Children in yellow tops playing guitar, keyboard and violin on stage beneath a Performing Arts sign'),
                $card('navy', 'star', 'young-silambam-training-in-the-playground', 'Silambam & Athletic Sports', 'Silambam, the traditional martial art of Tamil Nadu, and track athletics build stamina, balance, quick reflexes and discipline.', 'Sports & Silambam', 'Children in yellow tops and navy trousers practising Silambam with wooden sticks on open ground, in front of a Silambam Practices banner'),
            ]),
        ],
    ];
}

// Saved curriculum settings mixed with the defaults. Missing photo files are dropped; photos become URLs.
function ccur_get($url = true) {
    $cfg = ccur_defaults();
    $saved = json_decode(settings_get(['courses.curriculum'])['courses.curriculum'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    $dflt = ccur_defaults();
    foreach ($cfg['classes'] as $key => &$c) {
        $c['cards'] = fill_extras($c['cards'], $dflt['classes'][$key]['cards'], ['alt']);
        foreach ($c['cards'] as &$card) {
            if (($card['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $card['photo'])) $card['photo'] = '';
            if ($url) $card['photo'] = ($card['photo'] ?? '') === '' ? null : ['file' => $card['photo'], 'url' => '/media/' . $card['photo']];
        }
        unset($card);
    }
    unset($c);
    return $cfg;
}

// Accent colours for the small focus cards on the Courses pages
const COURSE_ACCENTS = ['purple', 'pink', 'blue', 'green', 'orange', 'teal'];

// Defaults for the Courses "Language & Literacy" focus section: text, small cards and a photo for every class
function clit_defaults() {
    $card = fn($color, $icon, $title, $text) => ['color' => $color, 'icon' => $icon, 'title' => $title, 'text' => $text];
    $cls = fn($pill, $heading, $text, $cards, $photo, $nIcon, $nTitle, $nText, $alt = '') => [
        'pill' => $pill, 'heading' => $heading, 'text' => $text, 'cards' => $cards,
        'photo' => 'library/' . $photo . '.webp', 'photo_alt' => $alt, 'note_icon' => $nIcon, 'note_title' => $nTitle, 'note_text' => $nText,
    ];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $cls('Communication & Confidence', 'Little Voices, Big *Expressions!*',
                'Every child has a story to tell. Through rhymes, songs, storytelling and group interactions in our Pre-KG programme, children begin to express themselves and build communication confidence.', [
                $card('purple', 'star', 'Twinkle Twinkle!', 'Singing rhymes out loud enhances memory, phonetics and joyful articulation.'),
                $card('pink', 'palette', 'Look what I made!', 'Proudly sharing creations builds strong self-esteem and ownership of ideas.'),
                $card('blue', 'book', 'Tell the story again!', 'Eager curiosity during story hour opens boundless worlds of imagination.'),
                $card('green', 'heart', 'We are best friends!', 'Forming kind, empathetic relationships that make schooling an absolute joy.'),
            ], 'storytime-adventures-in-the-classroom', 'book', 'Story Circle Time', 'Daily interactive reading & phonics sessions', 'Teacher in a pink saree reading a storybook to children in yellow uniforms beneath a Storytelling Time sign'),
            'lkg' => $cls('Language & Literacy', 'Every Letter Opens a New World!',
                'From recognising alphabet shapes to discovering letter sounds, children begin their language journey through storytelling, picture cards, songs and playful phonics activities. These experiences help build vocabulary, listening skills and early communication.', [
                $card('purple', 'alphabet', 'Alphabet Recognition', 'Visual identification of uppercase and lowercase letters with tactile 3D letters and alphabet puzzles.'),
                $card('pink', 'music', 'Letter-Sound Awareness', 'Phonetic rhyme chants and jolly sounds that connect letter symbols to everyday auditory cues.'),
                $card('blue', 'book', 'Picture & Word Association', 'Connecting flashcard visuals with vocabulary terms to expand cognitive memory and language fluency.'),
                $card('green', 'star', 'Listening & Vocabulary', 'Daily teacher-guided storytelling sessions that introduce new expressive words and conversational skills.'),
            ], 'circle-time-in-preschool', 'book', 'Interactive Phonics Hour', 'Animated storytelling & letter discovery every morning', 'Teacher sitting with children in a circle beside an alphabet wall chart and days-of-the-week chart'),
            'ukg' => $cls('Language & Literacy', 'From Phonics Fun to Confident *Storytellers!*',
                'UKG takes children from recognising letters and sounds towards early reading and sentence writing. Through phonics, blending, interactive stories, vocabulary-building activities and guided reading, children develop stronger language skills and confidence in expressing themselves.', [
                $card('purple', 'alphabet', 'Blending & Digraphs', 'Learning phonics in kindergarten moves on to blends (sh, ch, th) and long vowel sounds, helping children decode three- and four-letter words.'),
                $card('pink', 'palette', 'Pencil Control & Writing', 'Children move from letter tracing to writing short words and phrases in four-line notebooks, while expressing ideas through simple drawings and journals.'),
                $card('blue', 'music', 'Public Speaking & Elocution', 'Rhyme recitation, topic sharing and speaking activities help children express their thoughts clearly and build confidence in front of others.'),
                $card('green', 'book', 'Comprehension & Vocab', 'Guided reading sessions introducing rich descriptive vocabulary, characters, moral values and story retelling.'),
            ], 'young-speaker-at-english-competition', 'book', 'Fluent Readers Club', 'Guided phonics and decodable book reading every morning', 'Boy in a yellow school uniform speaking into a microphone on stage beside an English Speech Competition board'),
            'grade' => $cls('Literacy & Oratory', 'From Expressive Speakers to Fluent Young Writers!',
                'Grades 1 to 5 build on early reading to help children read, speak and write with confidence in English and Tamil. Recitation, drama, debate and creative writing give every child regular chances to share ideas and grow as expressive communicators.', [
                $card('purple', 'music', 'English Elocution & Speaking', 'Speech practice, debate and clear pronunciation build confidence at the microphone and on stage.'),
                $card('pink', 'book', 'Tamil Ilakkiyam & Thirukkural', 'Poetry recitation, drama and prose celebrate the richness of Tamil literature and heritage.'),
                $card('blue', 'palette', 'Creative Composition', 'Story structure, descriptive paragraphs, journal writing and character-building help children write with imagination.'),
                $card('green', 'bulb', 'Critical Reading & Library', 'Independent book reviews, literature circles and reading across different types of books build understanding and a habit of thoughtful reading.'),
            ], 'warm-classroom-reading-lesson', 'music', 'English Oratory & Assembly Declamation', 'Regular speaking practice at assembly builds confidence at the podium', 'Teacher in a cream saree reading a picture book with a young girl in a yellow school uniform'),
        ],
    ];
}

// Saved Language & Literacy settings mixed with the defaults. A missing photo file is dropped; the photo becomes a URL.
function clit_get($url = true) {
    $cfg = clit_defaults();
    $saved = json_decode(settings_get(['courses.literacy'])['courses.literacy'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    foreach ($cfg['classes'] as &$c) {
        if ($c['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = $c['photo'] === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Defaults for the Courses "Numeracy & Logic" focus section: text, small cards and a photo for every class
function cmath_defaults() {
    $card = fn($color, $icon, $title, $text) => ['color' => $color, 'icon' => $icon, 'title' => $title, 'text' => $text];
    $cls = fn($pill, $heading, $text, $cards, $photo, $nIcon, $nTitle, $nText, $alt = '') => [
        'pill' => $pill, 'heading' => $heading, 'text' => $text, 'cards' => $cards,
        'photo' => 'library/' . $photo . '.webp', 'photo_alt' => $alt, 'note_icon' => $nIcon, 'note_title' => $nTitle, 'note_text' => $nText,
    ];
    $blank = fn() => ['pill' => '', 'heading' => '', 'text' => '', 'cards' => [], 'photo' => '', 'note_icon' => 'numbers', 'note_title' => '', 'note_text' => ''];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $blank(), 'lkg' => $blank(),
            'ukg' => $cls('Numeracy & Logical Reasoning', 'Counting Smiles, Discovering Numbers & *Logic!*',
                'UKG number activities turn early maths into hands-on discovery. Children explore counting up to 100, place value, simple addition and subtraction using learning materials, and patterns that develop logical thinking.', [
                $card('orange', 'numbers', 'Operations (Number Sense & Sequences)', 'Grasping place value tens and ones, skip counting by 2, 5 and 10, and forward-backward sequences.'),
                $card('blue', 'bulb', 'Addition & Subtraction', 'Single-digit addition and subtraction using bead frames, ten-frames and number lines.'),
                $card('green', 'shapes', '2D & 3D Geometry', 'Distinguishing cubes, spheres, cylinders and pyramids, alongside vertices, edges and flat surfaces.'),
                $card('purple', 'sun', 'Time, Calendar & Measure', 'Reading clock hours, identifying days of the week and months, and balance beam weight comparisons.'),
            ], 'joyful-children-building-a-toy-castle', 'numbers', 'Hands-on Math & Logic', 'Concrete before Abstract', 'Boy and girl in yellow uniforms building a toy castle with colourful number blocks beside an abacus'),
            'grade' => $blank(),
        ],
    ];
}

// Saved Numeracy & Logic settings mixed with the defaults. A missing photo file is dropped; the photo becomes a URL.
function cmath_get($url = true) {
    $cfg = cmath_defaults();
    $saved = json_decode(settings_get(['courses.math'])['courses.math'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    foreach ($cfg['classes'] as &$c) {
        if ($c['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = $c['photo'] === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Defaults for the Courses "Speaking & Confidence" focus section: text, small cards and a photo for every class
function cspeak_defaults() {
    $card = fn($color, $icon, $title, $text) => ['color' => $color, 'icon' => $icon, 'title' => $title, 'text' => $text];
    $cls = fn($pill, $heading, $text, $cards, $photo, $nIcon, $nTitle, $nText, $alt = '') => [
        'pill' => $pill, 'heading' => $heading, 'text' => $text, 'cards' => $cards,
        'photo' => 'library/' . $photo . '.webp', 'photo_alt' => $alt, 'note_icon' => $nIcon, 'note_title' => $nTitle, 'note_text' => $nText,
    ];
    $blank = fn() => ['pill' => '', 'heading' => '', 'text' => '', 'cards' => [], 'photo' => '', 'note_icon' => 'music', 'note_title' => '', 'note_text' => ''];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $blank(), 'lkg' => $blank(), 'ukg' => $blank(),
            'grade' => $cls('Communication & Confidence', 'Growing Confidence Through *Every Word*',
                'Debates, storytelling, poetry recitation, stage plays and bilingual discussions help children listen carefully, think clearly and speak with confidence in front of an audience.', [
                $card('pink', 'music', 'Weekly Assembly Oratory', 'Students take turns to share morning thoughts, current affairs and inspiring speeches at assembly.'),
                $card('blue', 'globe', 'Bilingual Elocution & Debates', 'Structured debates and declamations help children present their views clearly in English and Tamil.'),
                $card('orange', 'bulb', 'Capstone Presentation & Viva', 'Students explain their end-of-term models and science portfolios to classmates and teachers.'),
            ], 'young-speaker-at-tamil-competition', 'star', 'Tamil Elocution & Poetic Recitation', 'Learning Thirukkural verses and expressive Tamil speech', 'Girl in a yellow school uniform speaking into a microphone on stage in front of a maroon curtain with paper stars'),
        ],
    ];
}

// Saved Speaking & Confidence settings mixed with the defaults. A missing photo file is dropped; the photo becomes a URL.
function cspeak_get($url = true) {
    $cfg = cspeak_defaults();
    $saved = json_decode(settings_get(['courses.speak'])['courses.speak'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    foreach ($cfg['classes'] as &$c) {
        if ($c['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = $c['photo'] === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}


// Shared reader for the Courses extra sections (Explore, Creations): saved settings over defaults; photos become URLs
function cextra_get($key, $cfg, $url = true) {
    $dflt = $cfg;
    $saved = json_decode(settings_get([$key])[$key] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $k => &$c) {
            $s = $saved['classes'][$k] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $f => $v) {
                if (array_key_exists($f, $s)) $c[$f] = $s[$f];
            }
        }
        unset($c);
    }
    $fix = function ($file) use ($url) {
        if (is_array($file)) $file = $file['file'] ?? '';
        if ($file !== '' && !is_file(MEDIA_PATH . '/' . $file)) $file = '';
        return $url ? ($file === '' ? null : ['file' => $file, 'url' => '/media/' . $file]) : $file;
    };
    foreach ($cfg['classes'] as $k => &$c) {
        $c['cards'] = fill_extras($c['cards'], $dflt['classes'][$k]['cards'], ['alt']);
        if (array_key_exists('photo', $c)) $c['photo'] = $fix($c['photo']);
        foreach ($c['cards'] as &$card) {
            if (array_key_exists('photo', $card)) $card['photo'] = $fix($card['photo']);
        }
        unset($card);
    }
    unset($c);
    return $cfg;
}

// Defaults for the Courses "Play, Explore, Discover & Grow" section: photo cards (Grades 1-5 only for now)
function cexp_defaults() {
    $card = fn($color, $icon, $photo, $title, $text, $alt = '') => ['color' => $color, 'icon' => $icon, 'photo' => 'library/' . $photo . '.webp', 'title' => $title, 'text' => $text, 'alt' => $alt];
    $blank = fn() => ['pill' => '', 'heading' => '', 'tagline' => '', 'text' => '', 'cards' => []];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $blank(), 'lkg' => $blank(), 'ukg' => $blank(),
            'grade' => ['pill' => 'Joyful Exploration & STEM Activities', 'heading' => 'Hands-On STEM Learning from Grade 1 to Grade 5', 'tagline' => 'STEM Activities that Turn Ideas into Working Models',
                'text' => 'STEM learning in primary classes turns maths and science ideas into things children can build, test and improve. Alongside hands-on science learning, each stage adds a new skill, from visual block coding to 3D design and sensor-based robotics, with STEM activities for primary learners that grow as they do.', 'cards' => [
                $card('blue', 'bulb', 'young-innovators-coding-together', 'Classes 1–2: Coding Activities', 'Children try visual block coding, build simple robots and follow step-by-step logic. These coding activities for children develop sequencing and early problem-solving skills.', 'Five children in yellow uniforms gathered around a small robot car and a laptop, with a Robotics & Coding sign behind them'),
                $card('pink', 'shapes', 'young-inventors-in-the-3d-printing-lab', 'Grades 3–4: 3D Design & Printing', 'Children learn child-friendly CAD modelling, explore geometric solids and watch their designs take shape on a safe PLA 3D printer.', 'Children watching a 3D printer make a pink vase beside a laptop, with toy rocket and dinosaur models on the table'),
                $card('orange', 'flask', 'young-inventors-robotics-fair', 'Grade 5: Advanced Robotics & INNOWIZ Expo', 'Grade 5 learners work with breadboard circuits, sensors and automated systems, then present their inventions at the annual INNOWIZ expo.', 'Teacher, parents and children at a busy robotics fair with laptops, a robot car and 3D-printed models on tables'),
            ]],
        ],
    ];
}
function cexp_get($url = true) { return cextra_get('courses.explore', cexp_defaults(), $url); }

// Defaults for the Courses "Little Hands, Wonderful Creations" section: small cards and a wide photo (Grades 1-5 only for now)
function ccre_defaults() {
    $card = fn($color, $icon, $title, $text, $tag) => ['color' => $color, 'icon' => $icon, 'title' => $title, 'text' => $text, 'tag' => $tag];
    $blank = fn() => ['pill' => '', 'heading' => '', 'text' => '', 'cards' => [], 'photo' => '', 'photo_alt' => ''];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $blank(), 'lkg' => $blank(), 'ukg' => $blank(),
            'grade' => ['pill' => 'Expression & Creativity', 'heading' => 'Creative Learning Activities that Bring Ideas to Life',
                'text' => 'Creative learning activities for primary students give every child a way to show what they imagine. From canvas painting and origami to clay modelling and stage performance, children build concentration, patience and pride in what they make.', 'cards' => [
                $card('pink', 'palette', 'Fine Art & Canvas Painting', 'Children practise acrylic and watercolour blending, still-life shading and canvas composition.', 'Aesthetic Mastery'),
                $card('blue', 'shapes', 'Paper Engineering & Origami', 'Careful folding, pop-up cards, tessellation and group dioramas build geometry and planning skills.', 'Structural Design'),
                $card('orange', 'sun', 'Sculpture & Pottery', 'Terracotta modelling, clay pottery techniques and relief sculpture help children shape ideas with their hands.', 'Tactile Sculpture'),
                $card('green', 'music', 'Theater & Classical Fusion', 'English and Tamil stage plays, Carnatic rhythm and Bharatanatyam mudras build poise and cultural pride.', 'Cultural Arts'),
            ], 'photo' => 'library/fun-friday-craft-adventures.webp', 'photo_alt' => 'Smiling children in yellow uniforms holding paper craft lion, flower and octopus models in front of a Fun Friday chalkboard'],
        ],
    ];
}
function ccre_get($url = true) { return cextra_get('courses.create', ccre_defaults(), $url); }

// Courses sections: setting key, reader and the label shown in the admin, in the same order as the live page
const COURSE_SECTIONS = [
    'hero' => 'Class hero', 'curriculum' => 'Core curriculum', 'literacy' => 'Language and literacy', 'math' => 'Numeracy and logic',
    'explore' => 'Play, explore, discover', 'create' => 'Little hands, wonderful creations', 'speak' => 'Speaking and confidence',
    'achievements' => 'Achievements', 'milestones' => 'Milestones', 'faq' => 'Frequently asked questions', 'admission' => 'Admissions banner',
];
const COURSE_READERS = ['hero' => 'chero_get', 'curriculum' => 'ccur_get', 'literacy' => 'clit_get', 'math' => 'cmath_get', 'explore' => 'cexp_get', 'create' => 'ccre_get', 'speak' => 'cspeak_get', 'achievements' => 'cach_get', 'milestones' => 'cmil_get', 'faq' => 'cfaq_get', 'admission' => 'cadm_get'];

// Sections hidden for one class only: ['lkg' => ['milestones'], ...]
function chidden_get() {
    $saved = json_decode(settings_get(['courses.hidden'])['courses.hidden'] ?? '', true);
    $out = [];
    foreach (COURSE_CLASSES as $k => $_) {
        $out[$k] = array_values(array_filter(is_array($saved[$k] ?? null) ? $saved[$k] : [], fn($x) => isset(COURSE_SECTIONS[$x])));
    }
    return $out;
}

// Defaults for the Courses "Frequently asked questions": questions and answers for every class (empty classes show nothing)
function cfaq_defaults() {
    $q = fn($q, $a) => ['q' => $q, 'a' => $a];
    $none = ['label' => '', 'heading' => '', 'text' => '', 'items' => []];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => [
                'label' => 'Pre-KG Questions', 'heading' => 'Frequently Asked Questions',
                'text' => 'Straight answers for parents looking at the Pre-KG programme at Shri Vidhyodhaya.',
                'items' => [
                    $q('What is the Pre-KG programme at Shri Vidhyodhaya?', 'Pre-KG is an early learning programme for young children at Shri Vidhyodhaya in Villupuram. It introduces preschool learning through play, creative activities, storytelling and gentle daily routines, helping children build a strong foundation for their educational journey.'),
                    $q('What is the age eligibility for Pre-KG admission?', "Age eligibility for Pre-KG admission depends on the school's admission guidelines. Please contact our Direct Admission Hotline at +91 94459 00092 to confirm the age requirement for the current academic year."),
                    $q('How does learning through play work in Pre-KG?', 'Children learn through interactive flashcards, group games, multisensory puzzles, paper crafts, rhymes and storytelling. These enjoyable, hands-on Pre-KG activities help young learners explore concepts, express themselves and develop essential early learning skills.'),
                    $q('What activities are included in the Pre-KG programme?', 'Our Pre-KG learning activities include creative crafting, life skills practice, smart classroom lessons, early STEM activities, rhymes, songs and story circle time. These experiences encourage curiosity, creativity, communication and confidence.'),
                    $q('Are STEM activities part of Pre-KG?', 'Yes. Our STEM activities for young learners introduce tactile exploration, early science ideas, basic patterns and geometric construction in a fun, hands-on way.'),
                    $q('How do I apply for Pre-KG admission?', 'Pre-KG admission is open for 2027–28. Use the Join Pre-KG or Admission Enquiry button, or call the Direct Admission Hotline on +91 94459 00092. Our team will guide you through preschool admission for your child.'),
                ],
            ],
            'lkg' => [
                'label' => 'LKG Questions', 'heading' => 'Frequently Asked Questions',
                'text' => 'Straight answers for parents looking at LKG classes at Shri Vidhyodhaya.',
                'items' => [
                    $q('What is LKG at Shri Vidhyodhaya?', 'LKG stands for Lower Kindergarten. At Shri Vidhyodhaya in Villupuram, our lower kindergarten classes introduce children to letters, sounds, numbers, colours and everyday discoveries through playful, hands-on activities.'),
                    $q('What age group is LKG for?', 'Our LKG page lists children aged 3.5 to 4.5 years. Please call the Direct Admission Hotline on +91 94459 00092 to confirm the age requirement for the current year.'),
                    $q('What do children learn in LKG?', 'Children learn alphabet recognition, phonics and sound awareness, early numeracy, shapes and colours, creative expression and teamwork, along with listening and vocabulary through storytelling.'),
                    $q('What learning activities do LKG children do?', 'LKG learning activities include picture and song-based alphabet play, rhymes and listening games, counting with toys and objects, sorting trays, drawing, colouring, simple crafts and circle time. This hands-on learning for LKG children keeps lessons joyful and easy to understand.'),
                    $q('Do LKG children do STEM activities?', 'Yes. STEM activities for LKG children are simple, hands-on explorations that sit alongside alphabet, number and shape learning, as an early exposure to curiosity and problem-solving.'),
                    $q('How does LKG prepare children for UKG?', 'LKG builds alphabet shape recognition, phonic sounds, basic counting, visual recognition and social confidence, so children are ready for UKG, the next class at our school.'),
                    $q('How do I apply for LKG admission in Villupuram?', 'LKG admission is open for 2027–28. Use the Join LKG or Admission Enquiry button, or call the Direct Admission Hotline on +91 94459 00092. Our team will guide you through lower kindergarten admission.'),
                ],
            ],
            'ukg' => [
                'label' => 'UKG Questions', 'heading' => 'Frequently Asked Questions',
                'text' => 'Straight answers for parents looking at the UKG class at Shri Vidhyodhaya.',
                'items' => [
                    $q('What is UKG at Shri Vidhyodhaya?', 'UKG stands for Upper Kindergarten. At Shri Vidhyodhaya in Villupuram, our UKG programme builds on early learning through phonics, English, number activities, STEM inquiry and creative arts, helping children develop skills for primary education.'),
                    $q('What is the age requirement for UKG admission?', 'Our UKG programme is intended for children aged 4.5 to 5.5 years. Parents can contact our Direct Admission Hotline at +91 94459 00092 to confirm the age eligibility for the current academic year.'),
                    $q('What learning activities are included in the UKG programme?', 'UKG learning activities include phonics, reading, English speaking, counting, number logic, science experiments, STEM inquiry, geometry, measurement and creative arts. These hands-on experiences encourage curiosity, independent thinking and confidence.'),
                    $q('How are English and numeracy taught in UKG?', 'Children develop English skills through phonics, blending, vocabulary, comprehension, guided reading and rhyme recitation. Numeracy includes counting to 100, place value, simple addition and subtraction, shapes, time and calendar activities.'),
                    $q('Does UKG include STEM?', 'Yes. Junior STEM and inquiry in UKG includes hands-on observation, plant germination, sink-or-float tests and shadow geometry, which build early scientific and spatial thinking.'),
                    $q('How does UKG prepare children for Grade 1?', 'Our UKG programme develops early reading, writing, numeracy and thinking skills alongside social responsibility and leadership. These learning experiences help children build confidence and prepare for the transition to Grade 1.'),
                    $q('How do I apply for UKG admission in Villupuram?', 'UKG admission is open for 2027–28. Use the Join UKG or Admission Enquiry button, or call the Direct Admission Hotline on +91 94459 00092. Our team will guide you through kindergarten admission for UKG.'),
                ],
            ],
            'grade' => [
                'label' => 'Grade 1–5 Questions', 'heading' => 'Frequently Asked Questions',
                'text' => 'Straight answers for parents looking at the primary classes at Shri Vidhyodhaya.',
                'items' => [
                    $q('Which classes does the primary programme cover?', 'Our primary programme covers Grade 1 to Grade 5 (Class 1 to Class 5). Children learn maths, English and Tamil, STEM and coding activities, environmental and social inquiry, creative arts and sport, through learning activities that run across all primary classes.'),
                    $q('What is activity-based learning in primary school?', 'Activity-based learning means children learn by doing: building models, solving problems, speaking, performing and exploring. At Shri Vidhyodhaya in Villupuram, these activities sit alongside strong foundations in maths, languages and science.'),
                    $q('Do primary classes include STEM and coding?', 'Yes. STEM learning runs through all five primary years. Children begin with robot coding and early logic in Classes 1–2, move to 3D design and printing in Grades 3–4, and work with circuits, sensors and robotics in Grade 5, finishing with the INNOWIZ expo.'),
                    $q('What activities are offered beyond the classroom?', 'Children take part in creative arts, Carnatic music, Bharatanatyam, stage drama, Silambam, athletics and eco-garden activities, along with school events such as the annual cultural day and the INNOWIZ expo.'),
                    $q('How does the school support holistic development?', 'Alongside academics, primary learners grow through character building, social responsibility, sport, the arts and communication. This supports confident, independent learners, not just strong exam results.'),
                    $q('How do I apply for Grade 1–5 admission?', 'Admissions are open now. Use the Join Grade 1–5 or Admission Enquiry button, or call the Direct Admission Hotline on +91 94459 00092. Our team will guide you through the steps and confirm eligibility for the class you want.'),
                ],
            ],
        ],
    ];
}

// Saved FAQ settings mixed with the defaults
function cfaq_get($url = true) {
    $cfg = cfaq_defaults();
    $saved = json_decode(settings_get(['courses.faq'])['courses.faq'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    return $cfg;
}

// Defaults for the Courses "Little Stars, Big Achievements" section: a heading, achievement cards and a note for every class
function cach_defaults() {
    $card = fn($color, $icon, $photo, $year, $title, $text, $alt = '') => ['color' => $color, 'icon' => $icon, 'photo' => 'library/' . $photo . '.webp', 'year' => $year, 'title' => $title, 'text' => $text, 'alt' => $alt];
    $cls = fn($pill, $heading, $tag, $text, $month, $cards, $nTitle, $nText) => [
        'pill' => $pill, 'heading' => $heading, 'tagline' => $tag, 'text' => $text, 'month' => $month, 'cards' => $cards,
        'btn_text' => 'View More', 'btn_url' => '/gallery', 'note_title' => $nTitle, 'note_text' => $nText,
    ];
    $note = 'At Shri Vidhyodhaya, we celebrate individual progress and joy rather than high-stakes competition. Every effort builds self-worth and lifelong enthusiasm.';
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $cls('Celebrating Our Stars • Events & Achievements', 'Little Stars, *Big Achievements!*', 'Celebrating Every Little Talent and Every Proud Family.',
                'Every celebration creates a memory, every performance builds confidence and every achievement deserves recognition. Explore the special moments and proud achievers from our school community.', 'Star Learner of the Month', [
                $card('pink', 'music', 'tamil-speech-recitation-winner', 'AY 2026–2027', 'தமிழ் உரைப்போம்', 'Expressive articulation, rhythm and native language storytelling with natural confidence.', 'Girl in a yellow school uniform inside a Tamil Speech Recitation Winner badge'),
                $card('blue', 'globe', 'little-english-elocution-winner', 'AY 2026–2027', 'Little a – English Elocution', 'Building fearless stage presence and delightful phonics pronunciation early on.', 'Boy in a yellow school uniform speaking into a microphone inside a Little a English Elocution Winner badge'),
                $card('orange', 'star', 'festora-childrens-annual-day-dance', 'AY 2026–2027', 'Festora Annual Cultural Day', 'Rhythmic movement, stage confidence, and joyful classical fusion performance.', 'Children in traditional costumes dancing in front of a Festora Annual Day Celebration backdrop'),
                $card('green', 'heart', 'stem-family-of-the-month-award', 'AY 2026–2027', 'STEM Family Recognition', 'Active home-and-school collaboration in experiential learning and sensory science.', 'Parents and a young boy holding the STEM Family of the Month trophy'),
                $card('pink', 'palette', 'creative-kids-painting-stockcake', 'AY 2026–2027', 'Creative Art & Colour Maestro', 'Exceptional imagination, vibrant finger painting, and fine motor art mastery.', 'Children in aprons finger painting on a large colourful canvas on the floor'),
                $card('purple', 'palette', 'colourful-preschool-craft-activity', 'AY 2026–2027', 'Hands-on Colour Exploration', 'Joyous sensory colour blending, texture appreciation and expressive palm art.', 'Teacher and children making paper crafts at a table beneath a Craft Activity sign'),
            ], 'Proud of Every Single Step Forward', $note),
            'lkg' => $cls('Celebrating Our Stars • Events & Achievements', 'Little LKG Stars, *Big Achievements!*', 'Celebrating Every LKG Talent and Every Proud Family.',
                'Every celebration creates a memory, every performance builds confidence and every achievement deserves recognition. Meet the LKG learners and proud families who make our school community shine.', 'Academic Topper-August Month(Current)', [
                $card('pink', 'music', 'tamil-speech-recitation-winner', 'AY 2026–2027', 'தமிழ் உரைப்போம்', 'LKG children practise Tamil speaking with clear words, rhythm and confident storytelling.', 'Girl in a yellow school uniform inside a Tamil Speech Recitation Winner badge'),
                $card('blue', 'globe', 'little-english-elocution-winner', 'AY 2026–2027', 'Little a – English Elocution', 'Early English elocution that builds clear phonics pronunciation and stage confidence.', 'Boy in a yellow school uniform speaking into a microphone inside a Little a English Elocution Winner badge'),
                $card('orange', 'star', 'festora-childrens-annual-day-dance', 'AY 2026–2027', 'Festora Annual Cultural Day', 'Joyful dance and stage performance at our annual cultural day.', 'Children in traditional costumes dancing in front of a Festora Annual Day Celebration backdrop'),
                $card('green', 'heart', 'stem-family-of-the-month-award', 'AY 2026–2027', 'STEM Family Recognition', 'Families who join their child’s learning through hands-on, curious STEM experiences at home and at school.', 'Parents and a young boy holding the STEM Family of the Month trophy'),
                $card('pink', 'palette', 'creative-kids-painting-stockcake', 'AY 2026–2027', 'Creative Art & Colour Maestro', 'Imaginative drawing and colouring, with growing control of colour and line.', 'Children in aprons finger painting on a large colourful canvas on the floor'),
                $card('purple', 'palette', 'colourful-preschool-craft-activity', 'AY 2026–2027', 'Hands-on Colour Exploration', 'Sensory colour mixing and texture play that spark curiosity.', 'Teacher and children making paper crafts at a table beneath a Craft Activity sign'),
            ], 'Proud of Every LKG Step Forward', 'At Shri Vidhyodhaya, LKG is about progress and joy, not high-stakes competition. Every effort builds self-worth and lifelong enthusiasm.'),
            'ukg' => $cls('Celebrating Our Stars • Events & Achievements', 'UKG Stars, *Big Achievements!*', 'Celebrating Every UKG Talent and Every Proud Family.',
                'Every celebration creates lasting memories, every performance builds confidence and every achievement deserves recognition. Discover the talents, efforts and special moments of our UKG learners as they grow and shine.', 'UKG Star Learners of the Month', [
                $card('pink', 'music', 'tamil-speech-recitation-winner', 'AY 2026–2027', 'தமிழ் உரைப்போம்', 'UKG speakers share Tamil stories with clear speech and growing confidence.', 'Girl in a yellow school uniform inside a Tamil Speech Recitation Winner badge'),
                $card('blue', 'globe', 'little-english-elocution-winner', 'AY 2026–2027', 'Little a – English Elocution', 'Confident English recitation and elocution, built on phonics and regular practice.', 'Boy in a yellow school uniform speaking into a microphone inside a Little a English Elocution Winner badge'),
                $card('orange', 'star', 'festora-childrens-annual-day-dance', 'AY 2026–2027', 'Festora Annual Cultural Day', 'Confident stage presence and expressive performance at our annual cultural day.', 'Children in traditional costumes dancing in front of a Festora Annual Day Celebration backdrop'),
                $card('green', 'heart', 'stem-family-of-the-month-award', 'AY 2026–2027', 'STEM Family Recognition', 'Families who support their child’s science and STEM curiosity through curiosity-led learning at home and at school.', 'Parents and a young boy holding the STEM Family of the Month trophy'),
                $card('pink', 'palette', 'creative-kids-painting-stockcake', 'AY 2026–2027', 'Creative Art & Colour Maestro', 'Detailed, imaginative art with confident use of colour.', 'Children in aprons finger painting on a large colourful canvas on the floor'),
                $card('purple', 'palette', 'colourful-preschool-craft-activity', 'AY 2026–2027', 'Hands-on Colour Exploration', 'Hands-on colour mixing and texture play, with growing creativity.', 'Teacher and children making paper crafts at a table beneath a Craft Activity sign'),
            ], 'Proud of Every UKG Step Forward', 'At Shri Vidhyodhaya, UKG is about growth and joy, not high-stakes competition. Every effort builds self-worth and lifelong enthusiasm.'),
            'grade' => $cls('Celebrating Our Stars • Events & Achievements', 'Grade 1–5 Stars, *Big Achievements!*', 'Celebrating Every Primary Talent and Every Proud Family.',
                'Every celebration creates lasting memories, every performance builds confidence and every achievement deserves recognition. Meet the Grade 1–5 learners who shine in speaking, the arts, STEM and more.', 'Primary Star Learners of the Month', [
                $card('pink', 'music', 'tamil-speech-recitation-winner', 'AY 2026–2027', 'தமிழ் உரைப்போம்', 'Grade 1–5 speakers share Tamil stories and poetry with clear speech and growing confidence.', 'Girl in a yellow school uniform inside a Tamil Speech Recitation Winner badge'),
                $card('blue', 'globe', 'little-english-elocution-winner', 'AY 2026–2027', 'English Elocution Achiever', 'Confident English speeches and recitation, built on regular practice and clear pronunciation.', 'Boy in a yellow school uniform speaking into a microphone inside an English Elocution Winner badge'),
                $card('orange', 'star', 'festora-childrens-annual-day-dance', 'AY 2026–2027', 'Festora Annual Cultural Day', 'Confident stage presence and expressive performance at our annual cultural day.', 'Children in traditional costumes dancing in front of a Festora Annual Day Celebration backdrop'),
                $card('green', 'heart', 'stem-family-of-the-month-award', 'AY 2026–2027', 'STEM Family Recognition', 'Families who support their child’s STEM curiosity through hands-on learning at home and at school.', 'Parents and a young boy holding the STEM Family of the Month trophy'),
                $card('pink', 'palette', 'creative-kids-painting-stockcake', 'AY 2026–2027', 'Creative Art & Colour Maestro', 'Imaginative artwork with confident use of colour and detail.', 'Children in aprons finger painting on a large colourful canvas on the floor'),
                $card('purple', 'palette', 'colourful-preschool-craft-activity', 'AY 2026–2027', 'Hands-on Colour Exploration', 'Colour mixing and texture play that build creativity and fine motor skills.', 'Teacher and children making paper crafts at a table beneath a Craft Activity sign'),
            ], 'Proud of Every Step Forward', 'At Shri Vidhyodhaya, primary learning is about progress and joy, not high-stakes competition. Every effort builds self-worth and lifelong enthusiasm.'),
                    ],
    ];
}

// Saved achievements settings mixed with the defaults. Missing photo files are dropped; photos become URLs.
function cach_get($url = true) {
    $cfg = cach_defaults();
    $saved = json_decode(settings_get(['courses.achievements'])['courses.achievements'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    $dflt = cach_defaults();
    foreach ($cfg['classes'] as $key => &$c) {
        $c['cards'] = fill_extras($c['cards'], $dflt['classes'][$key]['cards'], ['alt']);
        // Grade label shown on the photo; starter labels for Grade 1-5 until the school edits them
        $starter = $key === 'grade' ? ['Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 1', 'Grade 3'] : [];
        foreach ($c['cards'] as $n => &$gc) {
            if (!array_key_exists('grade', $gc)) $gc['grade'] = $starter[$n] ?? '';
        }
        unset($gc);
        foreach ($c['cards'] as &$card) {
            if (($card['photo'] ?? '') !== '' && !is_file(MEDIA_PATH . '/' . $card['photo'])) $card['photo'] = '';
            if ($url) $card['photo'] = ($card['photo'] ?? '') === '' ? null : ['file' => $card['photo'], 'url' => '/media/' . $card['photo']];
        }
        unset($card);
    }
    unset($c);
    return $cfg;
}

// Defaults for the Courses "Developmental Milestones" section: numbered cards, a photo, a floating badge and round value badges for every class
function cmil_defaults() {
    $cls = fn($pill, $heading, $text, $cards, $photo, $bIcon, $bTitle, $bText, $values, $alt = '') => [
        'pill' => $pill, 'heading' => $heading, 'text' => $text,
        'cards' => array_map(fn($c) => ['title' => $c[0], 'text' => $c[1]], $cards),
        'photo' => 'library/' . $photo . '.webp', 'photo_alt' => $alt, 'badge_icon' => $bIcon, 'badge_title' => $bTitle, 'badge_text' => $bText,
        'values' => array_map(fn($v) => ['icon' => $v[0], 'label' => $v[1]], $values),
    ];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $cls('Developmental Milestones', 'Growing *Happy, Confident* Little Ones', 'We watch every small step with care, so each child settles in, learns to share and grows in confidence at their own pace.', [
                ['Feeling Safe & Happy', 'Warm routines and loving teachers help children separate from home with a smile.'],
                ['Sharing & Friendship', 'Circle time and group play teach turn-taking, kindness and making first friends.'],
                ['Exploring the World', 'Sensory play and songs build curiosity, balance and early speech.'],
            ], 'mother-child-teacher', 'heart', 'Affectionate Guidance', 'Gentle care at every step of the day', [['heart', 'Kindness'], ['star', 'Curiosity'], ['sun', 'Joy']], 'Teacher and a mother helping a young child with a drawing at a classroom table'),
            'lkg' => $cls('Developmental Milestones', 'Every Little *Milestone Matters*', "LKG education at Shri Vidhyodhaya celebrates each child's growing confidence, curiosity, creativity and independence. Our nurturing learning environment supports holistic development for LKG children, encouraging them to explore at their own pace and take their next steps with joy.", [
                ['Curiosity & Inquisitiveness', 'Children actively ask questions, investigate how toys and materials work, and demonstrate enthusiastic wonder.'],
                ['Early Literacy & Numeracy Readiness', 'Building alphabet shape recognition, phonic sounds, basic counting and visual recognition that prepare children for UKG.'],
                ['Social Confidence & Independence', 'Life skills activities for LKG children help them express feelings politely, share comfortably with companions and manage classroom belongings independently.'],
            ], 'young-leaders-making-a-difference', 'heart', 'Affectionate Guidance', 'Child-Centred Mentorship', [['leaf', 'Care for Our Environment'], ['heart', 'Help Others'], ['star', 'Work Together']], 'Three smiling children watering a potted plant in front of a Be Responsible chalkboard, one wearing a red Student Leader sash'),
            'ukg' => $cls('Developmental Milestones', 'Getting Ready, *Growing Strong*', 'UKG prepares children for primary school with growing independence, early reading and writing, and the confidence to try new things.', [
                ['Independence & Responsibility', 'Children manage their belongings, follow routines and help classmates.'],
                ['Reading & Writing Readiness', 'Phonics, sight words and pencil control prepare them for Grade 1.'],
                ['Confidence & Expression', 'Show-and-tell, group projects and stage events build clear, brave speakers.'],
            ], 'how-to-teach-reading', 'star', 'Affectionate Guidance', 'Caring support on the way to Grade 1', [['heart', 'Respect'], ['star', 'Focus'], ['sun', 'Courage']], 'Teacher reading a picture book to young children seated around her on a classroom floor'),
            'grade' => $cls('Developmental Milestones', 'Building *Strong Minds* and Good Character', 'In the primary years we guide children in learning, discipline and values, tracking progress so every student keeps growing with confidence.', [
                ['Academic Foundation', 'Clear concepts in languages, maths and science, built through practice and projects.'],
                ['Character & Values', 'Respect, honesty and responsibility are part of every day, in class and on the field.'],
                ['Leadership & Teamwork', 'Clubs, events and group work help students lead, cooperate and speak up.'],
            ], 'school-award-ceremony-celebration', 'heart', 'Affectionate Guidance', 'Teachers who know and support every child', [['heart', 'Honesty'], ['star', 'Excellence'], ['sun', 'Leadership']], 'Teacher in a purple saree placing a medal on a smiling girl at a school award ceremony'),
        ],
    ];
}

// Saved milestones settings mixed with the defaults. A missing photo file is dropped; the photo becomes a URL.
function cmil_get($url = true) {
    $cfg = cmil_defaults();
    $saved = json_decode(settings_get(['courses.milestones'])['courses.milestones'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    foreach ($cfg['classes'] as &$c) {
        if ($c['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = $c['photo'] === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Defaults for the Courses class admissions banner: its own text, buttons, photo and hotline for every class
function cadm_defaults() {
    $cls = fn($label, $heading, $text, $features, $b1, $b2, $photo, $float, $bottom, $alt = '') => [
        'label' => $label, 'heading' => $heading, 'text' => $text, 'features' => $features,
        'btn1_text' => $b1, 'btn1_url' => '/#enquiry', 'btn2_text' => $b2, 'btn2_url' => '/#enquiry',
        'hotline' => '+91 94459 00092', 'photo' => 'library/' . $photo . '.webp', 'photo_alt' => $alt, 'float_tag' => $float, 'bottom_tag' => $bottom,
    ];
    return [
        'enabled' => true,
        'classes' => [
            'prekg' => $cls('Admissions Open 2027–2028', 'Give Your Little One the *Best Beginning!*', 'Pre-KG admission is open at Shri Vidhyodhaya in Villupuram. Join us in Pre-KG, where every day is a new adventure and the joy of learning is nurtured in the hearts of our youngest learners.',
                [], 'Join Pre-KG', 'Admission Enquiry', 'smiling-childs-abc-graduation-portrait', 'Little Beginners', 'Admissions Open 2027–28', 'Smiling girl in a graduation cap and gown holding colourful ABC letters'),
            'lkg' => $cls('Admissions Open 2027–2028', 'Give Your Child a Bright Start in *LKG!*', 'LKG admission in Villupuram is open at Shri Vidhyodhaya. Join us for lower kindergarten, where every day brings new letters, numbers and discoveries, and the joy of learning grows with every little step. Lower kindergarten admission enquiries are welcome.',
                ['Ages 3.5 – 4.5 Years', 'Joyful Activity Curriculum', 'Warm, Caring Mentors'], 'Join LKG', 'Admission Enquiry', 'joyful-young-graduates-with-diplomas', 'Class of Future', 'Admissions Open 2027–28', 'Two smiling children in graduation caps and gowns holding rolled diplomas tied with red ribbons'),
            'ukg' => $cls('Admissions Open 2027–2028', 'Give Your Child a Confident Start for *Grade 1!*', 'UKG admissions in Villupuram are open at Shri Vidhyodhaya. Give your child a confident start through engaging reading, number activities and hands-on learning experiences that build essential skills for primary school.',
                [], 'Join UKG', 'Admission Enquiry', 'cheerful-schoolchildren-with-books', 'Future Leaders', 'Admissions Open 2027–28', 'Smiling boy and girl in yellow school uniforms with backpacks, holding Grade 1 to 5 books'),
            'grade' => $cls('Admissions Open 2027–2028', 'Give Your Child a Confident Start in *Primary School!*', 'Primary school admissions in Villupuram are open at Shri Vidhyodhaya for Grades 1 to 5. Give your child a confident start through hands-on learning, STEM and coding activities and strong communication skills.',
                [], 'Join Grade 1–5', 'Admission Enquiry', 'indian-schoolchildren-with-grade-books', 'Bright Futures', 'Admissions Open 2027–28', 'Five smiling children in yellow school uniforms hugging books marked Grade 1 to Grade 5'),
        ],
    ];
}

// Saved class banner settings mixed with the defaults. A missing photo file is dropped; the photo becomes a URL.
function cadm_get($url = true) {
    $cfg = cadm_defaults();
    $saved = json_decode(settings_get(['courses.admission'])['courses.admission'] ?? '', true);
    if (is_array($saved)) {
        if (array_key_exists('enabled', $saved)) $cfg['enabled'] = !empty($saved['enabled']);
        foreach ($cfg['classes'] as $key => &$c) {
            $s = $saved['classes'][$key] ?? null;
            if (!is_array($s)) continue;
            foreach ($c as $k => $v) {
                if (array_key_exists($k, $s)) $c[$k] = $s[$k];
            }
        }
        unset($c);
    }
    foreach ($cfg['classes'] as &$c) {
        if ($c['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $c['photo'])) $c['photo'] = '';
        if ($url) $c['photo'] = $c['photo'] === '' ? null : ['file' => $c['photo'], 'url' => '/media/' . $c['photo']];
    }
    unset($c);
    return $cfg;
}

// Defaults for the Gallery page: heading, filter categories and photos (each with a small tag and a caption)
function gallery_defaults() {
    $p = fn($photo, $tag, $title, $text, $cat) => ['photo' => 'library/' . $photo . '.webp', 'tag' => $tag, 'title' => $title, 'text' => $text, 'category' => $cat];
    return [
        'enabled'   => true,
        'label'     => 'Our Photo Gallery',
        'heading'   => 'Our School *Gallery*',
        'tagline'   => 'Moments of Learning, Creativity & Joy',
        'text'      => 'Explore the special moments, joyful celebrations, creative activities, and memorable experiences of our little learners at Shri Vidhyodhaya Nursery & Primary School.',
        'all_label' => 'ALL',
        'page_size' => 12,
        'categories' => [
            ['key' => 'stem',    'label' => 'STEM, Robotics & 3D Printing', 'enabled' => true],
            ['key' => 'eca',     'label' => 'ECA', 'enabled' => true],
            ['key' => 'sports',  'label' => 'Sports Day – VELOCITY', 'enabled' => true],
            ['key' => 'annual',  'label' => 'Annual Day – FESTORA', 'enabled' => true],
            ['key' => 'innowiz', 'label' => 'Innowiz', 'enabled' => true],
            ['key' => 'speech',  'label' => 'Speech Competitions', 'enabled' => true],
        ],
        'photos' => [
            $p('young-silambam-stars-at-school', 'SILAMBAM', 'Silambam Training', 'Traditional martial art that builds balance, focus and discipline in our young learners.', 'eca'),
            $p('young-inventors-robotics-fair', 'STEM LAB', 'Water Rocket Physics', 'Demonstrating air compression and aerodynamic lift through hands-on experiments.', 'stem'),
            $p('life-skills-classroom-learning-activities', 'LIFE SKILL', 'Life Skills & Values', 'Care for the environment, helping others, teamwork and leadership every day.', 'eca'),
            $p('young-inventors-in-the-3d-printing-lab', '3D PRINTING', '3D Printing Lab', 'Young inventors design, print and test their own creations.', 'stem'),
            $p('young-nature-explorers-in-the-garden', 'LEARNING', 'Natural Learning', 'Little explorers observe plants, insects and birds in our school garden.', 'eca'),
            $p('kindergarten-admissions-in-chitrapuri', 'ADMISSION', 'A Warm Welcome', 'Our team welcomes new families and answers every question with care.', 'eca'),
            $p('stem-workshops-for-any-location-2245qfab', 'STEM LAB', 'STEM Workshop Day', 'Children build, test and explain working models with their teachers.', 'stem'),
            $p('stem-family-of-the-month-award', 'STEM AWARD', 'STEM Family of the Month', 'Celebrating families who learn and explore science together with us.', 'stem'),
            $p('young-innovators-coding-together', 'CODING', 'Little Coders', 'Fun first steps in coding and robotics, working together as a team.', 'stem'),
            $p('young-speaker-at-english-competition', 'SPEECH COMPETITION', 'English Speech Competition', 'Confident young speakers share their ideas on stage.', 'speech'),
            $p('young-speaker-at-tamil-competition', 'தமிழ் உரைப்போம்', 'Tamil Speech Competition', 'Expressive Tamil speaking that celebrates our language and culture.', 'speech'),
            $p('joyful-school-sports-day-race', 'SPORTS DAY', 'Sports Day VELOCITY', 'Energy, teamwork and sporting spirit on the track.', 'sports'),
            $p('festora-childrens-annual-day-dance', 'ANNUAL DAY', 'FESTORA Annual Day', 'Dance, colour and stage confidence on our big cultural day.', 'annual'),
        ],
    ];
}

// Every image file the website uses right now, with the sections that use it: ['library/x.webp' => ['Home · Hero', ...]].
// It reads the same merged settings the pages show, so an image removed from a section drops out at once.
const GALLERY_CLASSES = ['prekg' => 'Pre-KG', 'lkg' => 'LKG', 'ukg' => 'UKG', 'grade' => 'Grades 1–5 (general)', 'g1' => 'Grade 1', 'g2' => 'Grade 2', 'g3' => 'Grade 3', 'g4' => 'Grade 4', 'g5' => 'Grade 5'];

function site_images_in_use(&$classOf = null) {
    $groups = [
        'Home' => ['Hero' => 'hero_get', 'Announcement' => 'announcement_get', 'Advantages' => 'advantages_get', 'Academics' => 'academics_get', 'STEM' => 'stem_get', 'About' => 'about_get', 'News' => 'news_get', 'Beyond the Classroom' => 'beyond_get', 'Life at School' => 'life_get', 'Campus' => 'campus_get', 'Champions' => 'champions_get', 'Testimonials' => 'testimonials_get', 'Admission' => 'admission_get', 'Joyful Beginnings' => 'joyful_get'],
        'About' => ['Hero' => 'about_hero_get', 'Story' => 'story_get', 'Leaders' => 'leaders_get', 'Growth' => 'grow_get', 'STEM' => 'stemp_get', 'Purpose' => 'purpose_get', 'Celebrations' => 'cele_get', 'Campus' => 'cloc_get', 'Social' => 'social_get', 'Admissions banner' => 'cta_get', 'Vision & Mission' => 'vm_get'],
        'Academics' => ['Class hero' => 'chero_get', 'Curriculum' => 'ccur_get', 'Language' => 'clit_get', 'Numeracy' => 'cmath_get', 'Explore' => 'cexp_get', 'Creations' => 'ccre_get', 'Speaking' => 'cspeak_get', 'Achievements' => 'cach_get', 'Milestones' => 'cmil_get', 'Admissions banner' => 'cadm_get'],
    ];
    $used = [];
    $elsewhere = [];
    $classOf = [];
    $scan = function ($data, $src, $cls) use (&$used, &$elsewhere, &$classOf) {
        array_walk_recursive($data, function ($v) use (&$used, &$elsewhere, &$classOf, $src, $cls) {
            if (!is_string($v) || !preg_match('~^(library|pages)/[A-Za-z0-9\-_]+\.webp$~', $v)) return;
            $used[$v][$src] = true;
            if ($cls === '') $elsewhere[$v] = true; else $classOf[$v][$cls] = true;
        });
    };
    foreach ($groups as $page => $list) {
        foreach ($list as $label => $fn) {
            if (!function_exists($fn)) continue;
            $data = $fn();
            if ($page === 'Academics' && isset($data['classes']) && is_array($data['classes'])) {
                foreach ($data['classes'] as $k => $c) $scan($c, $page . ' · ' . $label, (string)$k);
            } else {
                $scan($data, $page . ' · ' . $label, '');
            }
        }
    }
    // A photo used only in Courses gets that class as a first guess; one used elsewhere stays school-wide
    foreach ($classOf as $f => $set) {
        $classOf[$f] = (isset($elsewhere[$f]) || count($set) !== 1) ? '' : array_key_first($set);
    }
    return array_map('array_keys', $used);
}

// Pictures that are graphics or portraits, not photos of school life: hidden from the Gallery until the admin shows them
function gallery_is_graphic($file) {
    return (bool)preg_match('~(cutout|glossy|logo|banner|blueprint|tools-collection|blastoff|robot-sitting|builder-on|scientist-on|bright-idea|dreamy-girl|portrait|chairman|founder|stock-photo|abacus|holding-this|smiling-boy|smiling-girl|cheerful-boy|young-student|graduate|mother-and-daughter|mother-child|winner|stockcake|how-to-teach|what-is|usi-article|schoolchildren-with|graduates|learning-toys|colourful-wooden)~', $file);
}

// A first title, tag and category for a photo the Gallery has not seen before (the admin can change them)
function gallery_class_from_name($name) {
    if (preg_match('~(^|-)grade-?([1-5])(-|$)~', $name, $m)) return 'g' . $m[2];
    if (preg_match('~(^|-)pre-?kg(-|$)~', $name)) return 'prekg';
    if (preg_match('~(^|-)lkg(-|$)~', $name)) return 'lkg';
    if (preg_match('~(^|-)ukg(-|$)~', $name)) return 'ukg';
    // Starter tag so the Pre-KG tab shows; the school can change it in the Gallery admin
    if (strpos($name, 'circle-time-in-preschool') === 0) return 'prekg';
    return '';
}

function gallery_auto($file, $cats) {
    $name = pathinfo($file, PATHINFO_FILENAME);
    $title = mb_substr(ucwords(trim(preg_replace('~[-_]+~', ' ', preg_replace('~-[a-z0-9]{8}$~', '', $name)))), 0, 60);
    $rules = ['innowiz' => 'innowiz', 'stem' => 'robot|stem|coding|3d|science|scientist|inventor|innovator|lab', 'sports' => 'sport|race|velocity', 'annual' => 'festora|annual|dance|performing|graduation|award', 'speech' => 'speech|speaker|elocution|recitation', 'eca' => 'silambam|craft|painting|art|nature|garden|circle|block|life-skills|fun-friday|story|reading'];
    $keys = array_column($cats, 'key');
    $cat = '';
    foreach ($rules as $k => $re) {
        if (in_array($k, $keys, true) && preg_match('~(' . $re . ')~', $name)) { $cat = $k; break; }
    }
    $tag = 'SCHOOL LIFE';
    foreach ($cats as $c) if ($c['key'] === $cat) $tag = mb_strtoupper(mb_substr($c['label'], 0, 25));
    return ['photo' => $file, 'tag' => $tag, 'title' => $title, 'text' => '', 'category' => $cat, 'show' => !gallery_is_graphic($file), 'pinned' => false, 'class' => gallery_class_from_name($name)];
}

// Saved gallery settings mixed with the defaults. The photo list follows the images the website uses:
// added to a section -> appears; removed everywhere -> disappears (unless pinned). $admin returns every photo, hidden ones too.
function gallery_get($url = true, $admin = false) {
    $cfg = gallery_defaults();
    $saved = json_decode(settings_get(['gallery'])['gallery'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    $keys = array_column($cfg['categories'], 'key');
    $classOf = [];
    $inUse = site_images_in_use($classOf);
    $seen = [];
    $photos = [];
    $add = function ($p) use (&$photos, &$seen, $inUse, $classOf, $keys, $url, $admin) {
        $file = $p['photo'];
        if (isset($seen[$file]) || !is_file(MEDIA_PATH . '/' . $file)) return;
        $seen[$file] = true;
        $p['show'] = !array_key_exists('show', $p) || !empty($p['show']);
        $p['pinned'] = !empty($p['pinned']);
        if (!isset($p['class']) || !isset(GALLERY_CLASSES[$p['class']])) $p['class'] = ($p['class'] ?? '') !== '' ? '' : (gallery_class_from_name(pathinfo($file, PATHINFO_FILENAME)) ?: ($classOf[$file] ?? ''));
        $p['used_in'] = $inUse[$file] ?? [];
        if (!$admin && (!$p['show'] || (!$p['used_in'] && !$p['pinned']))) return;
        if (!in_array($p['category'] ?? '', $keys, true)) $p['category'] = '';
        $p['text'] = $p['text'] ?? '';
        if ($url) $p['photo'] = ['file' => $file, 'url' => '/media/' . $file];
        $photos[] = $p;
    };
    foreach ($cfg['photos'] as $p) $add($p);
    foreach (array_keys($inUse) as $file) $add(gallery_auto($file, $cfg['categories']));
    $cfg['photos'] = $photos;
    $cfg['classes'] = array_map(fn($k, $l) => ['key' => $k, 'label' => $l], array_keys(GALLERY_CLASSES), GALLERY_CLASSES);
    return $cfg;
}

// ---- Videos: upload a file or paste a social media link ----
const VIDEO_MAX_MB = 100;

// Link from YouTube, Instagram, Facebook, Twitter/X or Vimeo (empty is fine)
function video_link_ok($u) {
    return $u === '' || (bool)preg_match('~^https://([a-z0-9-]+\.)?(youtube\.com|youtu\.be|instagram\.com|facebook\.com|fb\.watch|fb\.com|twitter\.com|x\.com|vimeo\.com)/[^\s<>"]*$~i', $u);
}

// Uploaded video file name from the form (string or {file}); '' if none. Calls $bad on a wrong name.
function video_file_of($c, $label, $bad) {
    $f = is_array($c['video'] ?? null) ? ($c['video']['file'] ?? '') : ($c['video'] ?? '');
    if ($f !== '' && (!preg_match('~^videos/vid-[a-f0-9]{16}\.(mp4|webm)$~', $f) || !is_file(MEDIA_PATH . '/' . $f))) $bad("$label: the uploaded video is not available");
    return $f;
}

// Video file becomes {file,url}; a missing file is dropped
function video_fix($c, $url) {
    $f = $c['video'] ?? '';
    if ($f !== '' && !is_file(MEDIA_PATH . '/' . $f)) $f = '';
    $c['video'] = $f === '' ? ($url ? null : '') : ($url ? ['file' => $f, 'url' => '/media/' . $f] : $f);
    return $c;
}


// About page "Admissions Open" gradient banner values used until the admin saves something
function cta_defaults() {
    return [
        'enabled'   => true,
        'badge'     => 'Admissions Open for 2027–2028',
        'heading'   => 'Give Your Child the Power to Explore, Learn & Shine.',
        'text'      => 'Join the Shri Vidhyodhaya learning community and let your child experience a joyful journey of curiosity, creativity and discovery.',
        'btn1_text' => 'Admission Enquiry',
        'btn1_url'  => '/#enquiry',
        'btn2_text' => 'Explore Our Academics',
        'btn2_url'  => '/courses',
        'photo'     => 'library/young-science-explorer-with-colorful-lab-experiments.webp',
        'photo_alt' => 'Smiling girl in a white lab coat pouring blue liquid from a flask into a beaker beside coloured test tubes',
    ];
}

// Saved banner settings mixed with the defaults; the photo becomes a ready-to-use URL
function cta_get($url = true) {
    $cfg = cta_defaults();
    $saved = json_decode(settings_get(['about.cta'])['about.cta'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    if ($cfg['photo'] !== '' && !is_file(MEDIA_PATH . '/' . $cfg['photo'])) $cfg['photo'] = '';
    if ($url) $cfg['photo'] = $cfg['photo'] === '' ? null : ['file' => $cfg['photo'], 'url' => '/media/' . $cfg['photo']];
    return $cfg;
}


// About "Our Vision / Our Mission" values used until the admin saves something
function vm_defaults() {
    return [
        'enabled'        => true,
        'vision_title'   => 'Our Vision',
        'vision_photo'   => 'library/children-exploring-globe-vision.webp',
        'vision_alt'     => 'Two children exploring a glowing globe with books, a telescope and a light bulb',
        'vision_text'    => 'To create a world of wisdom for the children by nurturing them on how to implement their gained knowledge.',
        'mission_title'  => 'Our Mission',
        'mission_photo'  => 'library/children-building-robot-mission.webp',
        'mission_alt'    => 'Children building a robot with gears, a rocket and a science flask',
        'mission_text'   => 'We are committed to providing a meaningful, child-centred, activity-based STEM curriculum that builds cognitive, intellectual, social and emotional skills, creating confidence in each child to apply their thoughts and achieve excellence in a dynamic global community.',
    ];
}

// Saved Vision / Mission settings mixed with the defaults
function vm_get($url = true) {
    $cfg = vm_defaults();
    $saved = json_decode(settings_get(['about.vm'])['about.vm'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    foreach (['vision_photo', 'mission_photo'] as $k) {
        if ($cfg[$k] !== '' && !is_file(MEDIA_PATH . '/' . $cfg[$k])) $cfg[$k] = '';
        if ($url) $cfg[$k] = $cfg[$k] === '' ? null : ['file' => $cfg[$k], 'url' => '/media/' . $cfg[$k]];
    }
    return $cfg;
}


// About page "Online Admission Desk" form texts used until the admin saves something
function aform_defaults() {
    return [
        'enabled'  => true,
        'label'    => 'Online Admission Desk',
        'heading'  => "Let\u{2019}s Begin a Wonderful Learning Journey!",
        'text'     => 'Have questions about school admission at Shri Vidhyodhaya? Share your details and connect with our school team.',
        'btn_text' => 'Send Enquiry',
        'note'     => 'Your contact details are secure. We look forward to welcoming you to the Shri Vidhyodhaya family.',
        'success'  => 'Thank you! Our admissions team will contact you very soon.',
    ];
}

// Saved form texts mixed with the defaults
function aform_get() {
    $cfg = aform_defaults();
    $saved = json_decode(settings_get(['about.form'])['about.form'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    return $cfg;
}

// Home "Frequently Asked Questions" values used until the admin saves something
function faq_defaults() {
    $q = fn($q, $a) => ['q' => $q, 'a' => $a];
    return [
        'enabled'  => true,
        'label'    => 'Parent Questions',
        'heading'  => 'Frequently Asked Questions',
        'text'     => 'Straight answers for parents looking for a nursery and primary school in Villupuram.',
        'items'    => [
            $q('Which classes does Shri Vidhyodhaya offer?', 'Shri Vidhyodhaya is a nursery and primary school in Villupuram, offering classes from Pre-KG to Grade 5, including LKG and UKG.'),
            $q('Where is Shri Vidhyodhaya school located in Villupuram?', 'Our campus is at 12E, Dhanalakshmi Garden, Trichy Main Road, Villupuram, Tamil Nadu. You can call +91 94459 00092 to reach the admission desk.'),
            $q('How do I apply for school admission?', 'Fill in the Request Admission Information form on this page, or call the admission desk on +91 94459 00092. Our academic counselling team will contact you with the prospectus and fee structure.'),
            $q('What is the admission age for Pre-KG?', 'Please contact our admission desk to confirm the age requirements for Pre-KG and other classes.'),
            $q('What is STEM learning at Shri Vidhyodhaya?', 'STEM stands for Science, Technology, Engineering and Mathematics. Our children learn through hands-on activities, experiments, robotics, coding and 3D printing, which turn curiosity into creativity.'),
            $q('Do you teach coding and 3D printing to young children?', 'Yes. Coding and robotics are part of the Grade 1–2 curriculum, and an introduction to 3D printing is part of the Grade 3–4 curriculum, through interactive, hands-on activities.'),
            $q('Which extracurricular activities does the school offer?', 'Children take part in English and Tamil speaking programmes, phonics, weekly Fun Friday craft activities, Silambam, keyboard and Bharatanatyam. Annual events include Innowiz (STEM expo), Festora (annual day) and Velocity (sports day).'),
            $q('Is school bus transportation available?', 'Yes. We offer safe and convenient school bus transportation. Mention your locality in the notes field of the admission form and the team will share transport details.'),
            $q('Is the campus safe for young children?', 'Yes. Our Villupuram campus is safe, hygienic and CCTV-monitored, and children are guided by warm, trained early childhood educators.'),
        ],
    ];
}

function faq_get() {
    $cfg = faq_defaults();
    $saved = json_decode(settings_get(['home.faq'])['home.faq'] ?? '', true);
    if (is_array($saved)) {
        foreach ($cfg as $k => $v) {
            if (array_key_exists($k, $saved)) $cfg[$k] = $saved[$k];
        }
    }
    return $cfg;
}

// SEO details (meta title and description) for every page, keyed by page
function seo_public() {
    $out = [];
    foreach (db()->query('SELECT page_key, meta_title, meta_description FROM seo_pages')->fetchAll() as $r) {
        $out[$r['page_key']] = ['title' => $r['meta_title'], 'description' => $r['meta_description']];
    }
    return $out;
}
