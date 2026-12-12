<?php
// Pages that have SEO details (key => name)
const SEO_PAGES = ['home' => 'Home', 'about' => 'About Us', 'courses' => 'Academics', 'courses-prekg' => 'Academics – Pre-KG', 'courses-lkg' => 'Academics – LKG', 'courses-ukg' => 'Academics – UKG', 'courses-grade' => 'Academics – Grade 1–5', 'gallery' => 'Gallery'];

// Read settings: pass a list of keys, get key => value (missing ones are null)
function settings_get($keys) {
    $out = array_fill_keys($keys, null);
    $in  = implode(',', array_fill(0, count($keys), '?'));
    $stmt = db()->prepare("SELECT skey, svalue FROM settings WHERE skey IN ($in)");
    $stmt->execute($keys);
    foreach ($stmt->fetchAll() as $row) {
        $out[$row['skey']] = $row['svalue'];
    }
    return $out;
}

// Save one setting
function settings_set($key, $value) {
    db()->prepare('INSERT INTO settings (skey, svalue) VALUES (?, ?) ON DUPLICATE KEY UPDATE svalue = VALUES(svalue)')
        ->execute([$key, $value]);
}

// Encrypt a secret before saving it (AES-256-GCM)
function secret_encrypt($plain) {
    $key = hash('sha256', APP_KEY, true);
    $iv  = random_bytes(12);
    $enc = openssl_encrypt($plain, 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $iv, $tag);
    return base64_encode($iv . $tag . $enc);
}

// Decrypt a saved secret (returns '' if it cannot be read)
function secret_decrypt($stored) {
    $raw = base64_decode((string) $stored, true);
    if ($raw === false || strlen($raw) < 29) return '';
    $key = hash('sha256', APP_KEY, true);
    $plain = openssl_decrypt(substr($raw, 28), 'aes-256-gcm', $key, OPENSSL_RAW_DATA, substr($raw, 0, 12), substr($raw, 12, 16));
    return $plain === false ? '' : $plain;
}

// Remove tags and extra spaces from text typed by an admin
function clean_text($text) {
    return trim(preg_replace('/\s+/', ' ', strip_tags((string) $text)));
}
