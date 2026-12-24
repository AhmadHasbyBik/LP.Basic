<?php
/**
 * Endpoint formulir kontak — /api/contact.php
 *
 * - Validasi input (nama, WhatsApp, pesan)
 * - Anti-spam: honeypot + waktu isi minimum + batas kirim per IP (berbasis file)
 * - Kirim email via SMTP email hosting memakai PHPMailer (tanpa Composer)
 * - Respons selalu JSON: { ok: bool, message: string, errors?: {field: msg} }
 *
 * Konfigurasi SMTP dibaca dari (urutan pertama yang ada):
 *   1. /home/USER/contact-config.php   ← DISARANKAN (di luar public_html)
 *   2. public_html/api/config.php      ← alternatif (diblokir .htaccess)
 * Lihat api/config.sample.php dan README.md.
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'message' => 'Metode tidak diizinkan.']);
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
    error_log('[contact] config tidak ditemukan. Dicari di: ' . implode(', ', $candidates));
    respond(500, ['ok' => false, 'message' => 'Formulir belum dikonfigurasi. Silakan hubungi kami lewat WhatsApp.']);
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
], $config);

/* ------------------------------------------------------------------ ORIGIN */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $allowed = $cfg['allowed_origins'];
    $originHost = parse_url($origin, PHP_URL_HOST);
    $host = preg_replace('/:\d+$/', '', (string)($_SERVER['HTTP_HOST'] ?? ''));
    $ok = $allowed ? in_array(rtrim($origin, '/'), $allowed, true) : ($originHost === $host);
    if (!$ok) {
        respond(403, ['ok' => false, 'message' => 'Permintaan ditolak.']);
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
    respond(200, ['ok' => true, 'message' => 'Terima kasih!']);
}

$errors = [];
$nameLen = mb_strlen($name);
if ($nameLen < 2 || $nameLen > 80) {
    $errors['name'] = 'Mohon isi nama Anda (2–80 karakter).';
} elseif (!preg_match("/^[\p{L}\p{M}\p{N} .,'’&()\/-]+$/u", $name) || !preg_match('/\p{L}/u', $name)) {
    // Sama persis dengan validasi di ContactForm.tsx agar tidak ada nama yang lolos di browser lalu ditolak server.
    $errors['name'] = 'Nama hanya boleh berisi huruf, angka, dan tanda baca sederhana.';
}

$digits = preg_replace('/\D/', '', $phone) ?? '';
if (strpos($digits, '0') === 0) {
    $digits = '62' . substr($digits, 1);
}
if (!preg_match('/^628\d{7,12}$/', $digits)) {
    $errors['phone'] = 'Nomor WhatsApp belum valid. Contoh: 0812 3456 7890.';
}

$msgLen = mb_strlen($message);
if ($msgLen < 10 || $msgLen > 1500) {
    $errors['message'] = 'Pesan minimal 10 dan maksimal 1.500 karakter.';
}

if ($errors) {
    respond(422, ['ok' => false, 'message' => 'Mohon periksa kembali isian Anda.', 'errors' => $errors]);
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
            respond(429, ['ok' => false, 'message' => 'Terlalu banyak percobaan. Coba lagi sebentar lagi, atau chat kami di WhatsApp.']);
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
    error_log('[contact] storage_dir tidak bisa ditulis: ' . $dir . ' (rate limit nonaktif)');
}

/* ------------------------------------------------------------------ EMAIL */
$waLink  = 'https://wa.me/' . $digits;
$when    = (new DateTimeImmutable('now', new DateTimeZone('Asia/Jakarta')))->format('d M Y, H:i') . ' WIB';
$e       = static fn (string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$subject = trim($cfg['subject_prefix'] . ' Pesan baru dari ' . $name);

$text = "Pesan baru dari formulir website\n\n"
    . "Nama     : {$name}\n"
    . "WhatsApp : +{$digits}\n"
    . "Balas WA : {$waLink}\n"
    . "Waktu    : {$when}\n"
    . "IP       : {$ip}\n\n"
    . "Pesan:\n{$message}\n";

$html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#1c1a16;max-width:560px">'
    . '<h2 style="font-size:20px;color:#143a36;margin:0 0 16px">Pesan baru dari website</h2>'
    . '<table cellpadding="6" style="border-collapse:collapse">'
    . '<tr><td style="color:#665d4f">Nama</td><td><strong>' . $e($name) . '</strong></td></tr>'
    . '<tr><td style="color:#665d4f">WhatsApp</td><td>+' . $e($digits) . '</td></tr>'
    . '<tr><td style="color:#665d4f">Waktu</td><td>' . $e($when) . '</td></tr>'
    . '</table>'
    . '<p style="white-space:pre-wrap;background:#f5efe5;padding:16px;border-radius:12px">' . $e($message) . '</p>'
    . '<p><a href="' . $e($waLink) . '" style="display:inline-block;background:#143a36;color:#fbf8f3;padding:12px 20px;border-radius:999px;text-decoration:none">Balas via WhatsApp</a></p>'
    . '</div>';

if ($cfg['driver'] === 'log') {
    $ok = is_dir($dir) && file_put_contents($dir . '/mail.log', "---- {$when}\nSubject: {$subject}\n{$text}\n", FILE_APPEND | LOCK_EX) !== false;
    $ok ? respond(200, ['ok' => true, 'message' => 'Pesan terkirim (mode log).'])
        : respond(500, ['ok' => false, 'message' => 'Gagal menyimpan pesan.']);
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
    $mail->setLanguage('id', __DIR__ . '/lib/PHPMailer/');

    $mail->setFrom((string)$cfg['from_email'], (string)$cfg['from_name']);
    $mail->addAddress((string)$cfg['to_email'], (string)$cfg['to_name']);
    $mail->Subject = $subject;
    $mail->isHTML(true);
    $mail->Body    = $html;
    $mail->AltBody = $text;
    $mail->send();
} catch (MailException $ex) {
    error_log('[contact] gagal kirim email: ' . ($mail->ErrorInfo ?? $ex->getMessage()));
    respond(502, ['ok' => false, 'message' => 'Server email sedang bermasalah. Silakan lanjutkan lewat WhatsApp, pesan Anda sudah kami siapkan.']);
}

respond(200, ['ok' => true, 'message' => 'Pesan terkirim. Terima kasih!']);
