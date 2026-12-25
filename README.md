# Landing Page — Ragi Pagi (contoh, tema toko roti)

Landing page satu halaman berbasis **Next.js 16 (App Router, TypeScript, Tailwind CSS v4)**, diekspor menjadi file statis (HTML/CSS/JS) supaya bisa di-upload ke **hosting cPanel biasa** (Apache/LiteSpeed + PHP, tanpa Node.js). Formulir kontak memakai **PHP + PHPMailer** dengan SMTP email hosting.

> Semua data usaha di proyek ini adalah **konten contoh** (usaha fiktif "Ragi Pagi", toko roti & pastry di Yogyakarta).
> Tema lain ada di branch terpisah: `theme/laundry` (Rumah Bilas), `theme/kopi` (Kopi Lereng), dan `theme/bakery` (branch ini).
> Setiap baris yang wajib diganti ditandai komentar `// GANTI`.

---

## Daftar isi

1. [Arah desain](#1-arah-desain)
2. [Prasyarat](#2-prasyarat)
3. [Menjalankan di komputer](#3-menjalankan-di-komputer)
4. [Mengubah konten dan bahasa](#4-mengubah-konten-dan-bahasa)
5. [Logo, foto, dan warna](#5-logo-foto-dan-warna)
6. [Mengisi konfigurasi email (SMTP)](#6-mengisi-konfigurasi-email-smtp)
7. [Build](#7-build)
8. [Uji lokal dengan PHP](#8-uji-lokal-dengan-php)
9. [Upload ke cPanel](#9-upload-ke-cpanel)
10. [Checklist sebelum live](#10-checklist-sebelum-live)
11. [Struktur folder](#11-struktur-folder)
12. [Pemecahan masalah](#12-pemecahan-masalah)

---

## 1. Arah desain

| | |
|---|---|
| **Mood** | Ceria · Hangat · Rumahan |
| **Palet** | Primer *Cherry* `#9B1B30` (merah ceri patisserie) · Aksen *Butter* `#F4C542` (kuning mentega) & *Berry* `#D94F84` (stiker raspberry) · Netral *Flour* `#FFFBF3 → #1C1A17` · Ilustrasi *Crust* (cokelat keemasan) |
| **Font** | Young Serif (judul, serif retro hangat) + Figtree (teks) + Caveat (tulisan tangan untuk aksen), di-bundle via `next/font` sehingga tidak ada request ke Google saat situs dibuka |
| **Visual** | Tanpa foto stok: komposisi ilustratif (sourdough, baguette, dan croissant beruap di atas kain gingham, di bawah kanopi toko), tekstur grain seperti taburan tepung |
| **Signature** | Motif **toko roti**: kanopi bergaris bertepi gelombang (`.awning`); kain kotak-kotak gingham (`.gingham`); pita bertepi renda (`.scalloped`); kartu ulasan bertepi kertas cupcake (`.liner`); stiker harga bulat; papan **jadwal keluar oven** yang otomatis menandai jadwal berikutnya (jam WIB); kartu "keluar oven berikutnya" di hero; wordmark kuning raksasa di footer |

Section: Navbar sticky → Hero → Strip angka → Etalase (kartu andalan + kartu produk + banner pesanan khusus) → Dari dapur kami (jadwal oven + keunggulan) → Ulasan (bisa di-swipe di HP) → FAQ → CTA + Kontak → Footer berkanopi, ditambah tombol WhatsApp melayang.

---

## 2. Prasyarat

- **Node.js 20.9+** dan npm (cek: `node -v`)
- **PHP 7.4+** dengan ekstensi **mbstring** (opsional di komputer, untuk menguji formulir; cek: `php -v` dan `php -m | grep mbstring`). Di hosting cPanel, mbstring biasanya sudah aktif; bila formulir error 500, aktifkan lewat *Select PHP Version → Extensions*.
- Saat `npm run build` butuh koneksi internet, karena `next/font` mengunduh file font sekali saat build.

## 3. Menjalankan di komputer

```bash
npm install
npm run dev
```

Buka <http://localhost:3000>. Perubahan di kode langsung tampil.

> Saat `npm run dev`, **formulir belum bisa mengirim** karena PHP tidak berjalan di server dev Next.js. Formulir akan menampilkan state "gagal" dan tombol WhatsApp. Untuk menguji formulir, lihat [bagian 8](#8-uji-lokal-dengan-php).

---

## 4. Mengubah konten dan bahasa

### Memilih bahasa situs

Satu situs memakai satu bahasa, dipilih saat build. Bawaannya bahasa Indonesia.

| Bahasa | File teks | Coba di komputer | Build |
|---|---|---|---|
| Indonesia (bawaan) | `src/content/site.id.ts` | `npm run dev` | `npm run build` |
| Inggris (contoh: "Early Crumb", dolar AS) | `src/content/site.en.ts` | `npm run dev:en` | `npm run build:en` |

- Folder `out/` hanya berisi bahasa yang terakhir di-build, termasuk balasan formulir, email masuk, 404, dan `api/config.sample.php`. Langkah upload-nya sama.
- Format harga, mata uang, zona waktu, dan aturan nomor telepon ada di blok `locale` di tiap file.
- **WhatsApp opsional di edisi Inggris.** Selama `contact.whatsapp` kosong, semua tombol WhatsApp hilang dan nomor telepon yang tampil. Tombol utama selalu mengarah ke formulir (`contact.primaryAction: "form"`).
- Teks balasan formulir & email: `public/api/lang/id.php` dan `public/api/lang/en.php`.
- Di file Inggris, baris yang wajib diganti ditandai `// REPLACE`.

### Mengubah teks

**Semua teks halaman ada di satu file per bahasa: [`src/content/site.id.ts`](src/content/site.id.ts) (Indonesia) atau [`src/content/site.en.ts`](src/content/site.en.ts) (Inggris).** Anda tidak perlu menyentuh komponen untuk mengganti isi.

| Bagian | Isi |
|---|---|
| `brand` | Nama usaha, kategori, tagline, ringkasan, kota, tahun berdiri, tipe usaha untuk Google (`schemaType`) |
| `seo` | **Domain final (`url`)**, judul & deskripsi Google, kata kunci |
| `contact` | Nomor WhatsApp (`62812…` tanpa `+`/spasi), email, alamat, link Google Maps, jam buka, area layanan |
| `social` | Instagram, TikTok, Google Maps |
| `hero` | Headline (maks. 10 kata, dibagi `headlineLead` / `headlineAccent` / `headlineTail`), subheadline, teks tombol, pesan WhatsApp, rating, janji toko (`promises`), kartu keluar oven (`ovenCard`), stiker bulat (`sticker`) |
| `stats` | Angka kepercayaan (angka + satuan + label) |
| `services.items` | Etalase: nama, ikon, harga, satuan, deskripsi. Item `featured: true` tampil sebagai kartu besar; idealnya 5 item (1 besar + 4 kartu) agar grid penuh |
| `services.banner` | Banner pesanan khusus (hampers, snack box, acara) di bawah etalase |
| `services.askMessage` | Template pesan WhatsApp tombol "Pesan" (nama produk otomatis masuk) |
| `why` | Jadwal keluar oven (`schedule`, jam WIB), 4 keunggulan, dan kutipan pendiri |
| `testimonials.items` | Testimoni: kutipan, nama, kota, rating, layanan |
| `faq.items` | Pertanyaan & jawaban |
| `contactSection` | Judul CTA dan semua teks formulir (label, pesan sukses/gagal) |

Ikon produk dan keunggulan bisa dipilih dari: `bread`, `croissant`, `wheat`, `cake`, `cookie`, `gift`, `truck`, `leaf`, `timer`, `heart`, `egg`, `store`.

Cari semua yang wajib diganti:

```bash
grep -rn "GANTI" src public/api/config.sample.php              # Indonesia
grep -rnw "REPLACE" src public/api/lang/config.sample.en.php   # Inggris
```

Setelah mengubah konten: jalankan `npm run build` (atau `npm run build:en`), lalu upload ulang (bagian 9).

---

## 5. Logo, foto, dan warna

**Logo / favicon.** Ganti isi [`src/app/icon.svg`](src/app/icon.svg) dengan logo klien (SVG persegi), lalu jalankan:

```bash
npm run brand     # membuat apple-icon.png, icon-512.png, favicon.ico dari icon.svg
```

Logo di navbar/footer ada di [`src/components/Logo.tsx`](src/components/Logo.tsx).

**Foto.** Taruh foto asli di folder `assets/` (JPG/PNG/WebP, sebaiknya ≥ 1600 px). Saat build, `scripts/optimize-images.mjs` (sharp) otomatis membuat versi **WebP 480/800/1200/1600/2000 px** + 1 fallback JPG di `public/images/` (nama file berisi hash, aman di-cache lama), lalu ditampilkan dengan `<picture>` + `srcset`.
Contoh untuk hero: simpan `assets/hero.jpg`, lalu di file teks (`site.id.ts` / `site.en.ts`) isi `hero.photo: "hero"`. Panel hero akan memakai foto dengan treatment warna hangat. Selama `photo` kosong, situs memakai komposisi ilustrasi bawaan.

**Warna.** Semua warna ada di blok `@theme` di [`src/app/globals.css`](src/app/globals.css) (`cherry`, `butter`, `berry`, `flour`, plus `crust` untuk ilustrasi). Ganti nilai HEX di sana. Jaga kontras teks minimal 4.5:1 (cek di <https://webaim.org/resources/contrastchecker/>).

---

## 6. Mengisi konfigurasi email (SMTP)

Formulir mengirim ke `/api/contact.php`, yang membaca konfigurasi SMTP dari file **di luar folder publik**. File konfigurasi ini **tidak ikut** di folder `out/`, sehingga tidak tertimpa saat Anda upload ulang.

### a. Buat akun email di cPanel

cPanel → **Email Accounts** → *Create*, misalnya `website@domainklien.com`. Lalu klik **Connect Devices** pada akun tersebut dan catat:

- *Outgoing Server*: biasanya `mail.domainklien.com`
- *SMTP Port*: **465** (SSL) — atau 587 (TLS)
- Username: alamat email lengkap; Password: password akun email

### b. Buat file konfigurasi (pilih SALAH SATU)

**Opsi A — disarankan (di luar `public_html`).**
cPanel → **File Manager** → buka folder *home* (satu tingkat **di atas** `public_html`, mis. `/home/namauser/`) → **+ File** → beri nama **`contact-config.php`** → *Edit*, lalu tempel isi dari `api/config.sample.php` dan isi nilainya:

```php
<?php
return [
    'driver'      => 'smtp',
    'smtp_host'   => 'mail.domainklien.com',
    'smtp_port'   => 465,
    'smtp_secure' => 'ssl',               // 'tls' jika port 587
    'smtp_user'   => 'website@domainklien.com',
    'smtp_pass'   => 'PASSWORD_EMAIL',
    'from_email'  => 'website@domainklien.com',  // samakan dengan smtp_user
    'from_name'   => 'Website Ragi Pagi',
    'to_email'    => 'pemilik@domainklien.com',  // EMAIL PENERIMA pesan
    'to_name'     => 'Admin',
];
```

**Opsi B — di dalam folder `api/`.**
Salin `public_html/api/config.sample.php` menjadi `public_html/api/config.php` lalu isi. File ini diblokir dari browser oleh `api/.htaccess`. Hati-hati: jangan sampai terhapus saat membersihkan folder sebelum upload ulang.

### c. Fitur keamanan formulir (sudah aktif)

- Validasi di browser **dan** di server (nama, nomor telepon, pesan 10–1.500 karakter)
- **Honeypot** (kolom tersembunyi) + waktu isi minimum 3 detik → bot "dianggap sukses" tanpa email terkirim
- **Batas kirim per IP**: maks. 5 pesan/jam, jeda 20 detik (berbasis file di `api/storage/`)
- Cek asal permintaan (*origin*), respons selalu **JSON**
- Email berisi tombol **"Balas via WhatsApp"** ke nomor pengirim (edisi Inggris: tombol telepon)
- Setelah sukses, pengunjung melihat tombol **"Lanjut chat WhatsApp"** berisi pesan yang sudah terformat (jika nomor WhatsApp diisi)

Opsi tambahan di config: `allowed_origins`, `rate_limit`, `subject_prefix`, dan `driver => 'log'` (uji coba: pesan hanya disimpan ke `api/storage/mail.log`, tidak dikirim).

---

## 7. Build

```bash
npm run build
```

Perintah ini otomatis (via `prebuild`) mengoptimasi gambar dan membuat ikon, lalu menghasilkan folder **`out/`** berisi seluruh situs statis, termasuk `.htaccess`, `404.html`, `api/contact.php`, PHPMailer, `robots.txt`, `sitemap.xml`, dan gambar Open Graph.

## 8. Uji lokal dengan PHP

```bash
npm run build
npm run preview          # = php -S localhost:8080 -t out
```

Buka <http://localhost:8080>. Untuk menguji formulir, buat file **`contact-config.php` di root proyek** (sejajar `package.json`; sudah di-`.gitignore`). Posisinya meniru `/home/user/` di hosting:

```php
<?php return ['driver' => 'log'];   // pesan disimpan ke out/api/storage/mail.log
```

Ganti `driver` ke `smtp` + isi data SMTP jika ingin mencoba kirim email sungguhan dari komputer.

> `php -S` tidak membaca `.htaccess` (kompresi, cache, dan redirect hanya aktif di hosting). Halaman yang tidak ada juga akan menampilkan beranda, bukan 404. Ini normal.

---

## 9. Upload ke cPanel

> Yang di-upload adalah **ISI** folder `out/`, bukan folder `out` itu sendiri.

**1. Buat file zip.**

- macOS/Linux: `npm run zip` → menghasilkan `upload-public_html.zip` di root proyek.
- Windows: buka folder `out`, pilih **semua isinya** (pastikan file tersembunyi `.htaccess` ikut, aktifkan *Hidden items* di File Explorer), klik kanan → *Send to* → *Compressed (zipped) folder*.

**2. Upload.** cPanel → **File Manager** → buka `public_html`.

- Klik **Settings** (kanan atas) → centang **Show Hidden Files (dotfiles)** → Save.
- Jika ini upload ulang: hapus file lama hasil build sebelumnya (`_next`, `index.html`, dll.). **Jangan** hapus `api/config.php` (jika memakai Opsi B) dan folder lain milik klien.
- Klik **Upload** → pilih file zip → tunggu sampai 100%.

**3. Ekstrak.** Kembali ke `public_html`, klik kanan file zip → **Extract** → pastikan tujuannya `/public_html` → *Extract Files*. Setelah itu hapus file zip-nya.

**4. Cek struktur.** Di dalam `public_html` harus langsung ada `index.html`, `.htaccess`, `_next/`, `api/`, dan seterusnya (bukan `public_html/out/index.html`).

**5. Izin folder.** Pastikan `public_html/api/storage` berizin **755** (klik kanan → *Change Permissions*) agar batas kirim per IP bisa berjalan.

**6. SSL.** cPanel → **SSL/TLS Status** → jalankan *AutoSSL* jika domain belum HTTPS. `.htaccess` otomatis mengarahkan semua pengunjung ke `https://`.

**7. Uji.** Buka domain, kirim formulir, dan pastikan email masuk (cek juga folder Spam).

---

## 10. Checklist sebelum live

- [ ] Semua `// GANTI` di `src/content/site.id.ts` (atau `// REPLACE` di `site.en.ts`) sudah diisi data asli (nama, WA, alamat, harga, testimoni asli, dll.)
- [ ] `seo.url` = domain final (penting untuk Open Graph, sitemap, dan JSON-LD)
- [ ] Logo klien di `src/app/icon.svg` dan `Logo.tsx`, lalu `npm run brand`
- [ ] `contact-config.php` sudah dibuat di hosting dan formulir sudah dites
- [ ] Nomor WhatsApp dites: klik tombol WA dari HP
- [ ] Bagikan link ke WhatsApp untuk cek pratinjau gambar OG
- [ ] Uji di <https://pagespeed.web.dev> setelah live
- [ ] (Opsional) Daftarkan `https://domain/sitemap.xml` di Google Search Console

---

## 11. Struktur folder

```
.
├── assets/                    # foto & logo asli klien (sumber, tidak di-upload langsung)
├── public/                    # disalin apa adanya ke out/
│   ├── .htaccess              # HTTPS, URL bersih, brotli/gzip, cache, header keamanan, 404
│   ├── api/
│   │   ├── contact.php        # endpoint formulir (validasi, honeypot, rate limit, JSON)
│   │   ├── config.sample.php  # contoh konfigurasi SMTP
│   │   ├── lang/              # teks balasan formulir & email per bahasa
│   │   ├── .htaccess          # hanya contact.php yang bisa diakses
│   │   ├── lib/PHPMailer/     # PHPMailer 7.5 (tanpa Composer)
│   │   └── storage/           # data rate-limit (diblokir dari browser)
│   ├── images/                # hasil optimasi gambar (otomatis)
│   ├── favicon.ico, icon-512.png
├── scripts/
│   ├── optimize-images.mjs    # sharp → WebP multi-ukuran + manifest
│   ├── brand-assets.mjs       # ikon dari src/app/icon.svg
│   └── select-lang.mjs, with-lang.mjs  # pilihan bahasa saat build
├── src/
│   ├── app/                   # layout (font, SEO, JSON-LD), page, 404, OG image, robots, sitemap
│   ├── components/            # setiap section & elemen UI
│   ├── content/site.id.ts     # ← SEMUA TEKS HALAMAN (Indonesia)
│   ├── content/site.en.ts     # ← SEMUA TEKS HALAMAN (Inggris)
│   ├── content/site.ts        # memilih bahasa saat build
│   └── lib/                   # tautan WhatsApp/formulir, format harga
├── contact-config.php         # (lokal saja, di-.gitignore) konfigurasi uji
└── out/                       # HASIL BUILD → isi folder ini yang di-upload
```

---

## 12. Pemecahan masalah

| Gejala | Penyebab & solusi |
|---|---|
| **Error 500** setelah upload | Ada modul Apache yang tidak tersedia. Buka `public_html/.htaccess`, beri `#` pada blok yang dicurigai (mis. baris `Header always set Content-Security-Policy`), simpan, lalu tes lagi. Cek juga *cPanel → Errors*. |
| Situs tampil tanpa gaya / putih | Folder `_next` tidak ikut ter-upload, atau isi `out/` masuk ke subfolder. Ulangi bagian 9. |
| Formulir: *"Formulir belum dikonfigurasi"* | File `contact-config.php` belum ada di `/home/user/` (atau `api/config.php`). |
| Formulir: *"Server email sedang bermasalah"* | Data SMTP salah. Coba port 587 + `'smtp_secure' => 'tls'`. Detail error tercatat di *cPanel → Errors* / `error_log`. |
| Email masuk Spam | Pastikan `from_email` = `smtp_user`, dan aktifkan SPF + DKIM di *cPanel → Email Deliverability*. |
| *"Terlalu banyak percobaan"* saat tes | Batas 5 pesan/jam per IP. Hapus file `rl_*.json` di `api/storage/` atau ubah `rate_limit` di config. |
| Perubahan tidak muncul | HTML tidak di-cache, tetapi coba *hard refresh* (Ctrl+Shift+R). Pastikan sudah `npm run build` ulang. |
