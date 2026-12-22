<?php
// Public: the website forms send enquiries here
require_once __DIR__ . '/../../init.php';
require_method('POST');
require_once __DIR__ . '/../../helpers/site.php';

$in = get_input();

// Hidden field: bots fill it, people do not
if (!empty($in['website'])) {
    respond(['success' => true]);
}

$type    = in_array($in['type'] ?? '', ['admission', 'contact'], true) ? $in['type'] : 'contact';
$name    = trim($in['name'] ?? '');
$email   = trim($in['email'] ?? '');
$phone   = trim($in['phone'] ?? '');
$class   = trim($in['class_name'] ?? '');
$age     = trim($in['child_age'] ?? '');
$cname   = trim($in['child_name'] ?? '');
$message = trim($in['message'] ?? '');

if ($type === 'admission') {
    // Admission form: name and mobile are needed, notes are optional
    if ($name === '' || $phone === '') {
        respond(['success' => false, 'message' => 'Please enter the parent name and mobile number'], 400);
    }
    // The age is needed unless the child's name was given (About page form)
    if (($age === '' && $cname === '') || mb_strlen($age) > 30) {
        respond(['success' => false, 'message' => "Please enter your child's age"], 400);
    }
    if (!in_array($class, enquiry_form_get()['programmes'], true)) {
        respond(['success' => false, 'message' => 'Please choose a programme'], 400);
    }
} else {
    if ($name === '' || $message === '') {
        respond(['success' => false, 'message' => 'Please enter your name and message'], 400);
    }
    $age = '';
    $cname = '';
}
if ($email === '' && $phone === '') {
    respond(['success' => false, 'message' => 'Please enter an email or phone number'], 400);
}
if ($email !== '' && (!filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/\.[A-Za-z]{2,}$/', $email))) {
    respond(['success' => false, 'message' => 'Please enter a valid email'], 400);
}
// Phone: exactly 10 digits (a leading +91 or 0 is allowed) and saved as "+91 9876543210"
if ($phone !== '') {
    $digits = preg_replace('/\D/', '', $phone);
    if (strlen($digits) === 12 && str_starts_with($digits, '91')) $digits = substr($digits, 2);
    elseif (strlen($digits) === 11 && $digits[0] === '0') $digits = substr($digits, 1);
    if (!preg_match('/^\d{10}$/', $digits)) {
        respond(['success' => false, 'message' => 'Please enter a valid 10-digit mobile number'], 400);
    }
    $phone = '+91 ' . $digits;
}
if (mb_strlen($name) > 100 || mb_strlen($cname) > 100 || mb_strlen($message) > 2000) {
    respond(['success' => false, 'message' => 'Text is too long'], 400);
}

// Limit: 5 enquiries per IP in 10 minutes
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$stmt = db()->prepare('SELECT COUNT(*) FROM enquiries WHERE ip = ? AND created_at > DATE_SUB(NOW(), INTERVAL 10 MINUTE)');
$stmt->execute([$ip]);
if ($stmt->fetchColumn() >= 5) {
    respond(['success' => false, 'message' => 'Too many messages. Please try again later.'], 429);
}

db()->prepare('INSERT INTO enquiries (type, name, email, phone, class_name, child_age, child_name, message, ip) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    ->execute([$type, $name, $email ?: null, $phone ?: null, $class ?: null, $age ?: null, $cname ?: null, $message, $ip]);

$id = (int) db()->lastInsertId();
$popup = thanks_get();
$reference = $popup['ref_prefix'] . '-' . date('Y') . '-' . str_pad((string) $id, 4, '0', STR_PAD_LEFT);

notify_enquiry(['type' => $type, 'name' => $name, 'email' => $email, 'phone' => $phone, 'class_name' => $class, 'child_age' => $age, 'child_name' => $cname, 'message' => $message, 'reference' => $reference]);

$thanks = $type === 'admission' ? enquiry_form_get()['success'] : 'Thank you! We will contact you soon.';
if ($type !== 'admission') $popup['pill'] = 'Message received';
respond(['success' => true, 'message' => $thanks, 'reference' => $reference, 'popup' => $popup]);
