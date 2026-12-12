<?php
// Email settings saved from the admin (password is decrypted only here)
function email_config() {
    $keys = ['host', 'port', 'encryption', 'username', 'password', 'from_email', 'from_name', 'enabled', 'notify_to'];
    $s = settings_get(array_map(fn($k) => "email.$k", $keys));
    $cfg = [];
    foreach ($keys as $k) $cfg[$k] = $s["email.$k"];
    $cfg['password'] = secret_decrypt($cfg['password']);
    return $cfg;
}

// Remove line breaks so nobody can inject extra email headers
function mail_clean($text) {
    return trim(str_replace(["\r", "\n", '%0a', '%0d'], '', (string) $text));
}

// Read the server reply; returns the 3-digit code (waits for the last line of a multi-line reply)
function smtp_read($fp, &$text = '') {
    $text = '';
    while (($line = fgets($fp, 515)) !== false) {
        $text .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') break;
    }
    return (int) substr($text, 0, 3);
}

// Send one command and check the reply code
function smtp_cmd($fp, $cmd, $expect) {
    fwrite($fp, $cmd . "\r\n");
    $code = smtp_read($fp, $text);
    if (!in_array($code, (array) $expect, true)) {
        throw new Exception('Mail server said: ' . trim(preg_replace('/\s+/', ' ', $text)));
    }
}

// Send a plain text email through SMTP. Returns [true] or [false, error message]
function smtp_send($cfg, $to, $subject, $body, $html = '', $replyTo = '') {
    $fp = null;
    try {
        $secure = $cfg['encryption'] === 'ssl';
        $fp = @stream_socket_client(($secure ? 'ssl://' : 'tcp://') . $cfg['host'] . ':' . (int) $cfg['port'], $errno, $errstr, 12);
        if (!$fp) throw new Exception("Cannot connect to {$cfg['host']}:{$cfg['port']} ($errstr)");
        stream_set_timeout($fp, 12);

        if (smtp_read($fp) !== 220) throw new Exception('Mail server did not welcome us');
        $host = preg_replace('/[^A-Za-z0-9.-]/', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
        smtp_cmd($fp, "EHLO $host", 250);
        if ($cfg['encryption'] === 'tls') {
            smtp_cmd($fp, 'STARTTLS', 220);
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) throw new Exception('Could not start a secure connection');
            smtp_cmd($fp, "EHLO $host", 250);
        }
        smtp_cmd($fp, 'AUTH LOGIN', 334);
        smtp_cmd($fp, base64_encode($cfg['username']), 334);
        smtp_cmd($fp, base64_encode($cfg['password']), 235);

        $from = mail_clean($cfg['from_email']);
        $to   = mail_clean($to);
        smtp_cmd($fp, "MAIL FROM:<$from>", 250);
        smtp_cmd($fp, "RCPT TO:<$to>", [250, 251]);
        smtp_cmd($fp, 'DATA', 354);

        $name = mail_clean($cfg['from_name']);
        $head = 'From: ' . ($name ? '=?UTF-8?B?' . base64_encode($name) . "?= <$from>" : $from) . "\r\n"
              . "To: $to\r\n"
              . (filter_var($replyTo, FILTER_VALIDATE_EMAIL) ? 'Reply-To: ' . mail_clean($replyTo) . "\r\n" : '')
              . 'Subject: =?UTF-8?B?' . base64_encode(mail_clean($subject)) . "?=\r\n"
              . 'Date: ' . date('r') . "\r\nMIME-Version: 1.0\r\n";
        if ($html !== '') {
            // Plain text and designed HTML in one message; the mail app shows the best one it can
            $b = 'sv_' . bin2hex(random_bytes(8));
            $head .= "Content-Type: multipart/alternative; boundary=\"$b\"\r\n\r\n";
            $msg = "--$b\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($body))
                 . "--$b\r\nContent-Type: text/html; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html))
                 . "--$b--\r\n";
        } else {
            $head .= "Content-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
            $msg = chunk_split(base64_encode($body));
        }
        fwrite($fp, $head . $msg . "\r\n.\r\n");
        if (smtp_read($fp, $text) !== 250) throw new Exception('Mail server did not accept the message');
        @fwrite($fp, "QUIT\r\n");
        fclose($fp);
        return [true];
    } catch (Exception $e) {
        if ($fp) @fclose($fp);
        // The password is never part of an error message
        return [false, str_replace($cfg['password'] ?: "\0", '***', $e->getMessage())];
    }
}

// Write a line to the mail log (testing and errors)
function mail_log($text) {
    $dir = dirname(__DIR__) . '/logs';
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    file_put_contents($dir . '/mail.log', '[' . date('Y-m-d H:i:s') . "] $text\n" . str_repeat('-', 40) . "\n", FILE_APPEND);
}

// Send an email: through SMTP once Email Settings are saved, else save it to the log file
function send_mail($to, $subject, $body) {
    $cfg = email_config();
    // Real sending as soon as the email settings are complete; until then emails go to the log file
    if ($cfg['host'] && $cfg['username'] && $cfg['password'] && $cfg['from_email']) {
        [$ok, $error] = smtp_send($cfg, $to, $subject, $body) + [1 => ''];
        if (!$ok) mail_log("Could not send to $to: $error");
        return $ok;
    }
    mail_log("To: $to\nSubject: $subject\n$body");
    return true;
}


// ---------- Enquiry notification email (designed in the school brand colours) ----------

function mail_h($v) { return htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8'); }

// One row of the details card
function mail_row($label, $value, $last = false) {
    if ((string) $value === '') return '';
    $line = $last ? '' : 'border-bottom:1px solid #f1ede4;';
    return '<tr><td style="padding:11px 0;' . $line . 'width:130px;color:#5b6478;font-size:14px;">' . mail_h($label)
         . '</td><td style="padding:11px 0;' . $line . 'color:#1c2c4b;font-size:14px;font-weight:600;">' . mail_h($value) . '</td></tr>';
}

// Builds [subject, plain text, html] for a new enquiry
function enquiry_email($e) {
    $admission = $e['type'] === 'admission';
    $child = $e['child_name'] !== '' ? $e['child_name'] : '';
    $subject = $admission
        ? 'New admission enquiry' . ($child !== '' ? ": $child" : ": {$e['name']}") . ($e['class_name'] !== '' ? " for {$e['class_name']}" : '')
        : "New website message from {$e['name']}";
    $when = date('j M Y, g:i a');
    $source = $admission ? 'admission enquiry form' : 'contact form';

    $text = "$subject\nReceived on $when from the website $source\n\n"
          . (!empty($e['reference']) ? "Reference: {$e['reference']}
" : '')
          . ($admission ? "Parent name: {$e['name']}\n" : "Name: {$e['name']}\n")
          . ($e['phone'] !== '' ? "Mobile: {$e['phone']}\n" : '')
          . ($e['email'] !== '' ? "Email: {$e['email']}\n" : '')
          . ($child !== '' ? "Child's name: $child\n" : '')
          . ($e['child_age'] !== '' ? "Child's age: {$e['child_age']}\n" : '')
          . ($e['class_name'] !== '' ? "Programme: {$e['class_name']}\n" : '')
          . ($e['message'] !== '' ? "\nMessage:\n{$e['message']}\n" : '');

    $headline = $admission
        ? 'A parent is interested in <span style="color:#e8307a;">' . mail_h($e['class_name'] ?: 'admission') . '</span>'
        : 'New message from <span style="color:#e8307a;">' . mail_h($e['name']) . '</span>';
    $pill = $e['class_name'] !== '' ? '<span style="background:#eaf3de;color:#3b6d11;border-radius:99px;padding:3px 12px;font-size:13px;font-weight:600;">' . mail_h($e['class_name']) . '</span>' : '';

    $rows = mail_row('Reference', $e['reference'] ?? '')
          . mail_row($admission ? 'Parent name' : 'Name', $e['name'])
          . mail_row('Mobile', $e['phone']) . mail_row('Email', $e['email'])
          . mail_row("Child's name", $child) . mail_row("Child's age", $e['child_age']);
    if ($pill !== '') $rows .= '<tr><td style="padding:11px 0;width:130px;color:#5b6478;font-size:14px;">Programme</td><td style="padding:11px 0;">' . $pill . '</td></tr>';

    $btns = '';
    if ($e['phone'] !== '') $btns .= '<a href="tel:' . mail_h(preg_replace('/[^0-9+]/', '', $e['phone'])) . '" style="display:inline-block;background:#e8307a;color:#ffffff;text-decoration:none;border-radius:99px;padding:11px 24px;font-size:14px;font-weight:600;margin:0 10px 8px 0;">Call ' . mail_h($e['phone']) . '</a>';

    $msgBox = $e['message'] !== ''
        ? '<tr><td style="padding:10px 28px 4px;background:#fffaf0;"><div style="font-size:12px;color:#5b6478;margin-bottom:6px;">Message from the ' . ($admission ? 'parent' : 'visitor') . '</div>'
        . '<div style="background:#ffffff;border-left:4px solid #f4c84a;padding:12px 16px;font-size:14px;color:#1c2c4b;line-height:1.6;">' . nl2br(mail_h($e['message'])) . '</div></td></tr>' : '';

    $stripe = '';
    foreach (['#e8307a', '#d87848', '#f4c84a', '#60a848', '#288f88', '#7950c7'] as $c) $stripe .= '<td style="height:5px;background:' . $c . ';font-size:0;line-height:0;">&nbsp;</td>';

    $html = '<!DOCTYPE html><html><body style="margin:0;padding:20px 10px;background:#f3f1ea;font-family:Arial,Helvetica,sans-serif;">'
      . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;">'
      . '<tr><td style="background:#1c2c4b;padding:22px 28px 18px;"><div style="font-size:17px;font-weight:700;color:#ffffff;letter-spacing:0.02em;">SHRI VIDHYODHAYA</div>'
      . '<div style="font-size:11px;color:#f4c84a;letter-spacing:0.12em;margin-top:2px;">NURSERY &amp; PRIMARY SCHOOL</div></td></tr>'
      . '<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' . $stripe . '</tr></table></td></tr>'
      . '<tr><td style="padding:26px 28px 8px;background:#fffaf0;"><span style="display:inline-block;background:#fff4f8;color:#e8307a;border:1px solid #f6d9e5;border-radius:99px;padding:4px 14px;font-size:12px;font-weight:600;">'
      . ($admission ? 'New admission enquiry' : 'New website message') . '</span>'
      . '<div style="font-size:22px;font-weight:700;color:#1c2c4b;margin:12px 0 4px;line-height:1.3;">' . $headline . '</div>'
      . '<div style="font-size:13px;color:#5b6478;">Received on ' . mail_h($when) . ' from the website ' . $source . '</div></td></tr>'
      . '<tr><td style="padding:14px 28px 6px;background:#fffaf0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #f1ede4;border-radius:14px;"><tr><td style="padding:6px 18px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $rows . '</table></td></tr></table></td></tr>'
      . $msgBox
      . '<tr><td style="padding:22px 28px 18px;background:#fffaf0;">' . $btns . '</td></tr>'
      . '<tr><td style="background:#1c2c4b;padding:16px 28px;font-size:12px;color:#c9d1e3;line-height:1.6;">This email was sent automatically from the Shri Vidhyodhaya website ' . $source . '.<br>12E, Dhanalakshmi Garden, Trichy Main Road, Villupuram, Tamil Nadu</td></tr>'
      . '</table></body></html>';
    return [$subject, $text, $html];
}

// Email a new enquiry to the school. Never stops the enquiry from being saved.
function notify_enquiry($e) {
    try {
        $cfg = email_config();
        $to = trim((string) $cfg['notify_to']) ?: $cfg['from_email'];
        [$subject, $text, $html] = enquiry_email($e);
        if ($cfg['host'] && $cfg['username'] && $cfg['password'] && $cfg['from_email'] && filter_var($to, FILTER_VALIDATE_EMAIL)) {
            [$ok, $error] = smtp_send($cfg, $to, $subject, $text, $html, $e['email']) + [1 => ''];
            if (!$ok) mail_log("Could not send enquiry email: $error");
        } else {
            mail_log("To: $to\nSubject: $subject\n$text");
        }
    } catch (Throwable $t) {
        mail_log('Enquiry email failed: ' . $t->getMessage());
    }
}
