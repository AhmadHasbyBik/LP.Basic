<?php
/**
 * Teks balasan formulir & email — Bahasa Indonesia.
 * scripts/select-lang.mjs menyalin bahasa terpilih menjadi api/lang.php di folder out/.
 * Kunci di file ini harus sama dengan en.php.
 */
return [
    'phone_rule'    => 'id',                    // 'id' = HP Indonesia | 'intl' = nomor internasional
    'timezone'      => 'Asia/Jakarta',
    'date_format'   => 'd M Y, H:i \W\I\B',
    'mailer_lang'   => 'id',

    'method'        => 'Metode tidak diizinkan.',
    'no_config'     => 'Formulir belum dikonfigurasi. Silakan hubungi kami lewat WhatsApp.',
    'forbidden'     => 'Permintaan ditolak.',
    'bot_ok'        => 'Terima kasih!',
    'name_length'   => 'Mohon isi nama Anda (2–80 karakter).',
    'name_invalid'  => 'Nama hanya boleh berisi huruf, angka, dan tanda baca sederhana.',
    'phone_invalid' => 'Nomor WhatsApp belum valid. Contoh: 0812 3456 7890.',
    'message_length' => 'Pesan minimal 10 dan maksimal 1.500 karakter.',
    'check_fields'  => 'Mohon periksa kembali isian Anda.',
    'rate_limited'  => 'Terlalu banyak percobaan. Coba lagi sebentar lagi, atau chat kami di WhatsApp.',
    'log_sent'      => 'Pesan terkirim (mode log).',
    'log_failed'    => 'Gagal menyimpan pesan.',
    'mail_failed'   => 'Server email sedang bermasalah. Silakan lanjutkan lewat WhatsApp, pesan Anda sudah kami siapkan.',
    'sent'          => 'Pesan terkirim. Terima kasih!',

    'subject'       => 'Pesan baru dari',
    'text_intro'    => 'Pesan baru dari formulir website',
    'html_title'    => 'Pesan baru dari website',
    'label_name'    => 'Nama',
    'label_phone'   => 'WhatsApp',
    'label_reply'   => 'Balas WA',
    'label_time'    => 'Waktu',
    'label_message' => 'Pesan',
    'reply_button'  => 'Balas via WhatsApp',

    // Catatan untuk error_log hosting
    'err_config'    => 'config tidak ditemukan. Dicari di: ',
    'err_storage'   => 'storage_dir tidak bisa ditulis (rate limit nonaktif): ',
    'err_mail'      => 'gagal kirim email: ',
];
