<?php
/**
 * Endpoint formulir kontak — /api/contact.php
 *
 * - Validasi input (nama, nomor telepon/WhatsApp, pesan)
 * - Anti-spam: honeypot + waktu isi minimum + batas kirim per IP (berbasis file)
 * - Kirim email via SMTP email hosting memakai PHPMailer (tanpa Composer)
 * - Respons selalu JSON: { ok: bool, message: string, errors?: {field: msg} }
 *
 * Konfigurasi SMTP dibaca dari (urutan pertama yang ada):
 *   1. /home/USER/contact-config.php   ← DISARANKAN (di luar public_html)
 *   2. public_html/api/config.php      ← alternatif (diblokir .htaccess)
 * Lihat api/config.sample.php dan README.md.
 *
 * Teks balasan & email ada di api/lang/id.php dan api/lang/en.php. Hasil build
 * hanya membawa bahasa terpilih, sebagai api/lang.php.
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

$t = require is_file(__DIR__ . '/lang.php') ? __DIR__ . '/lang.php' : __DIR__ . '/lang/id.php';

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'message' => $t['method']]);
}

/* ------------------------------------------------------------------ CONFIG */
$docRoot = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? dirname(__DIR__)), '/');
$candidates = array_filter([
    getenv('CONTACT_CONFIG') ?: null,
    dirname($docRoot) . '/contact-config.php',
    __DIR__ . '/config.php',
]);
$config = null;
foreach ($candidates as $file) {
    if (is_file($file) && is_readable($file)) {
        $config = require $file;
        break;
    }
}
if (!is_array($config)) {
    error_log('[contact] ' . $t['err_config'] . implode(', ', $candidates));
    respond(500, ['ok' => false, 'message' => $t['no_config']]);
}

$cfg = array_merge([
    'driver'          => 'smtp',          // 'smtp' | 'log' (log = uji lokal, tidak mengirim email)
    'smtp_host'       => '',
    'smtp_port'       => 465,
    'smtp_secure'     => 'ssl',           // 'ssl' (465) | 'tls' (587)
    'smtp_user'       => '',
    'smtp_pass'       => '',
    'from_email'      => '',
    'from_name'       => 'Website',
    'to_email'        => '',
    'to_name'         => '',
    'subject_prefix'  => '[Website]',
    'allowed_origins' => [],              // mis. ['https://rumahbilas.id']; kosong = cek host otomatis
    'rate_limit'      => ['max' => 5, 'window' => 3600, 'min_interval' => 20],
    'ip_header'       => '',              // mis. 'HTTP_CF_CONNECTING_IP' bila situs di belakang Cloudflare
    'storage_dir'     => __DIR__ . '/storage',
    'min_fill_ms'     => 3000,
    'timezone'        => $t['timezone'],  // zona waktu di email
], $config);

/* ------------------------------------------------------------------ ORIGIN */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $allowed = $cfg['allowed_origins'];
    $originHost = parse_url($origin, PHP_URL_HOST);
    $host = preg_replace('/:\d+$/', '', (string)($_SERVER['HTTP_HOST'] ?? ''));
    $ok = $allowed ? in_array(rtrim($origin, '/'), $allowed, true) : ($originHost === $host);
    if (!$ok) {
        respond(403, ['ok' => false, 'message' => $t['forbidden']]);
    }
}

/* ------------------------------------------------------------------ INPUT */
$input = $_POST;
if (!$input && strpos((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json') !== false) {
    $raw = file_get_contents('php://input', false, null, 0, 20000);
    $input = json_decode((string)$raw, true) ?: [];
}

$clean = static function ($v, int $max): string {
    $v = is_string($v) ? $v : '';
    $v = strip_tags($v);
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    $v = trim($v);
    return mb_substr($v, 0, $max);
};

$name    = $clean($input['name'] ?? '', 120);
$phone   = $clean($input['phone'] ?? '', 40);
$message = $clean($input['message'] ?? '', 3000);
$honey   = (string)($input['company'] ?? '');
$elapsed = (int)($input['elapsed'] ?? 0);

// Bot: honeypot terisi atau formulir diisi terlalu cepat → pura-pura sukses
if ($honey !== '' || ($elapsed > 0 && $elapsed < (int)$cfg['min_fill_ms'])) {
    respond(200, ['ok' => true, 'message' => $t['bot_ok']]);
}

$errors = [];
$nameLen = mb_strlen($name);
if ($nameLen < 2 || $nameLen > 80) {
    $errors['name'] = $t['name_length'];
} elseif (!preg_match("/^[\p{L}\p{M}\p{N} .,'’&()\/-]+$/u", $name) || !preg_match('/\p{L}/u', $name)) {
    // Sama persis dengan validasi di ContactForm.tsx agar tidak ada nama yang lolos di browser lalu ditolak server.
    $errors['name'] = $t['name_invalid'];
}

$digits = preg_replace('/\D/', '', $phone) ?? '';
if ($t['phone_rule'] === 'id') {
    if (strpos($digits, '0') === 0) {
        $digits = '62' . substr($digits, 1);
    }
    $phoneOk   = (bool)preg_match('/^628\d{7,12}$/', $digits);
    $phoneShow = '+' . $digits;
    $replyLink = 'https://wa.me/' . $digits;
} else {
    // Nomor internasional: 7–15 digit (E.164), kode negara boleh tidak ditulis.
    $phoneOk   = (bool)preg_match('~^\+?[\d ().\/-]+$~D', $phone) && (bool)preg_match('/^\d{7,15}$/D', $digits);
    $phoneShow = $phone;
    $replyLink = 'tel:' . (strpos($phone, '+') === 0 ? '+' : '') . $digits;
}
if (!$phoneOk) {
    $errors['phone'] = $t['phone_invalid'];
}

$msgLen = mb_strlen($message);
if ($msgLen < 10 || $msgLen > 1500) {
    $errors['message'] = $t['message_length'];
}

if ($errors) {
    respond(422, ['ok' => false, 'message' => $t['check_fields'], 'errors' => $errors]);
}

/* ------------------------------------------------------------------ RATE LIMIT */
$dir = rtrim((string)$cfg['storage_dir'], '/');
if (!is_dir($dir)) {
    @mkdir($dir, 0700, true);
}
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
// Di belakang Cloudflare/proxy, REMOTE_ADDR adalah IP proxy sehingga semua pengunjung
// berbagi satu kuota. Header IP asli hanya dipakai bila diaktifkan di config.
$ipHeader = (string)($cfg['ip_header'] ?? '');
if ($ipHeader !== '' && !empty($_SERVER[$ipHeader])) {
    $forwarded = trim(explode(',', (string)$_SERVER[$ipHeader])[0]);
    if (filter_var($forwarded, FILTER_VALIDATE_IP)) {
        $ip = $forwarded;
    }
}
$rl = $cfg['rate_limit'];
$now = time();

if (is_dir($dir) && is_writable($dir)) {
    $file = $dir . '/rl_' . hash('sha256', $ip . '|' . __FILE__) . '.json';
    $fh = fopen($file, 'c+');
    if ($fh && flock($fh, LOCK_EX)) {
        $hits = json_decode((string)stream_get_contents($fh), true) ?: [];
        $hits = array_values(array_filter($hits, static fn ($t) => is_int($t) && $t > $now - (int)$rl['window']));
        $last = $hits ? max($hits) : 0;

        if (count($hits) >= (int)$rl['max'] || ($last && $now - $last < (int)$rl['min_interval'])) {
            flock($fh, LOCK_UN);
            fclose($fh);
            $retry = count($hits) >= (int)$rl['max'] ? (min($hits) + (int)$rl['window'] - $now) : ((int)$rl['min_interval'] - ($now - $last));
            header('Retry-After: ' . max(1, $retry));
            respond(429, ['ok' => false, 'message' => $t['rate_limited']]);
        }

        $hits[] = $now;
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode($hits));
        fflush($fh);
        flock($fh, LOCK_UN);
        fclose($fh);
    }

    // Bersih-bersih file lama (± 1% permintaan)
    if (random_int(1, 100) === 1) {
        foreach (glob($dir . '/rl_*.json') ?: [] as $old) {
            if (filemtime($old) < $now - 86400) {
                @unlink($old);
            }
        }
    }
} else {
    error_log('[contact] ' . $t['err_storage'] . $dir);
}

/* ------------------------------------------------------------------ EMAIL */
$when    = (new DateTimeImmutable('now', new DateTimeZone((string)$cfg['timezone'])))->format($t['date_format']);
$e       = static fn (string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$subject = trim($cfg['subject_prefix'] . ' ' . $t['subject'] . ' ' . $name);

$row     = static fn (string $label, string $value): string => str_pad($label, 9) . ": {$value}\n";
$text = "{$t['text_intro']}\n\n"
    . $row($t['label_name'], $name)
    . $row($t['label_phone'], $phoneShow)
    . $row($t['label_reply'], $replyLink)
    . $row($t['label_time'], $when)
    . $row('IP', $ip)
    . "\n{$t['label_message']}:\n{$message}\n";

$html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#1c1a16;max-width:560px">'
    . '<h2 style="font-size:20px;color:#143a36;margin:0 0 16px">' . $e($t['html_title']) . '</h2>'
    . '<table cellpadding="6" style="border-collapse:collapse">'
    . '<tr><td style="color:#665d4f">' . $e($t['label_name']) . '</td><td><strong>' . $e($name) . '</strong></td></tr>'
    . '<tr><td style="color:#665d4f">' . $e($t['label_phone']) . '</td><td>' . $e($phoneShow) . '</td></tr>'
    . '<tr><td style="color:#665d4f">' . $e($t['label_time']) . '</td><td>' . $e($when) . '</td></tr>'
    . '</table>'
    . '<p style="white-space:pre-wrap;background:#f5efe5;padding:16px;border-radius:12px">' . $e($message) . '</p>'
    . '<p><a href="' . $e($replyLink) . '" style="display:inline-block;background:#143a36;color:#fbf8f3;padding:12px 20px;border-radius:999px;text-decoration:none">' . $e($t['reply_button']) . '</a></p>'
    . '</div>';

if ($cfg['driver'] === 'log') {
    $ok = is_dir($dir) && file_put_contents($dir . '/mail.log', "---- {$when}\nSubject: {$subject}\n{$text}\n", FILE_APPEND | LOCK_EX) !== false;
    $ok ? respond(200, ['ok' => true, 'message' => $t['log_sent']])
        : respond(500, ['ok' => false, 'message' => $t['log_failed']]);
}

require __DIR__ . '/lib/PHPMailer/Exception.php';
require __DIR__ . '/lib/PHPMailer/PHPMailer.php';
require __DIR__ . '/lib/PHPMailer/SMTP.php';

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = (string)$cfg['smtp_host'];
    $mail->Port       = (int)$cfg['smtp_port'];
    $mail->SMTPAuth   = true;
    $mail->Username   = (string)$cfg['smtp_user'];
    $mail->Password   = (string)$cfg['smtp_pass'];
    $mail->SMTPSecure = $cfg['smtp_secure'] === 'tls' ? PHPMailer::ENCRYPTION_STARTTLS : PHPMailer::ENCRYPTION_SMTPS;
    $mail->Timeout    = 15;
    $mail->CharSet    = PHPMailer::CHARSET_UTF8;
    $mail->setLanguage($t['mailer_lang'], __DIR__ . '/lib/PHPMailer/');

    $mail->setFrom((string)$cfg['from_email'], (string)$cfg['from_name']);
    $mail->addAddress((string)$cfg['to_email'], (string)$cfg['to_name']);
    $mail->Subject = $subject;
    $mail->isHTML(true);
    $mail->Body    = $html;
    $mail->AltBody = $text;
    $mail->send();
} catch (MailException $ex) {
    error_log('[contact] ' . $t['err_mail'] . ($mail->ErrorInfo ?? $ex->getMessage()));
    respond(502, ['ok' => false, 'message' => $t['mail_failed']]);
}

respond(200, ['ok' => true, 'message' => $t['sent']]);
