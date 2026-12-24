<?php
/**
 * CONTOH KONFIGURASI FORMULIR KONTAK — JANGAN isi password di file ini.
 *
 * Cara pakai (pilih SALAH SATU):
 *  A. DISARANKAN — di luar public_html:
 *     salin isi file ini ke  /home/USERNAME_CPANEL/contact-config.php
 *     (satu tingkat DI ATAS folder public_html), lalu isi nilainya.
 *  B. Alternatif — salin menjadi  public_html/api/config.php
 *     (sudah diblokir dari akses publik oleh api/.htaccess).
 *
 * File config asli TIDAK ikut di folder out/, jadi tidak akan tertimpa saat
 * Anda meng-upload ulang hasil build.
 */
return [
    // 'smtp' = kirim email sungguhan | 'log' = hanya simpan ke api/storage/mail.log (uji coba)
    'driver'      => 'smtp',

    // Data SMTP dari cPanel → Email Accounts → Connect Devices
    'smtp_host'   => 'mail.domainanda.com',   // GANTI
    'smtp_port'   => 465,                     // 465 (SSL) atau 587 (TLS)
    'smtp_secure' => 'ssl',                   // 'ssl' untuk 465, 'tls' untuk 587
    'smtp_user'   => 'website@domainanda.com',// GANTI: akun email hosting lengkap
    'smtp_pass'   => 'PASSWORD_EMAIL',        // GANTI

    // Pengirim harus sama dengan smtp_user agar tidak masuk spam
    'from_email'  => 'website@domainanda.com',// GANTI
    'from_name'   => 'Website Rumah Bilas',   // GANTI

    // Penerima pesan formulir
    'to_email'    => 'halo@domainanda.com',   // GANTI: EMAIL PENERIMA
    'to_name'     => 'Admin Rumah Bilas',     // GANTI

    'subject_prefix' => '[Website]',

    // Kosongkan untuk otomatis (hanya menerima dari domain yang sama)
    'allowed_origins' => [],                  // mis. ['https://rumahbilas.id']

    // Maks. 5 pesan per IP per jam, jeda minimal 20 detik antar kiriman
    'rate_limit' => ['max' => 5, 'window' => 3600, 'min_interval' => 20],

    // Isi 'HTTP_CF_CONNECTING_IP' HANYA bila domain memakai proxy Cloudflare (awan oranye),
    // agar batas kirim dihitung per pengunjung, bukan per IP Cloudflare. Selain itu biarkan kosong.
    'ip_header' => '',
];
