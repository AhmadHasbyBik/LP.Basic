/**
 * ============================================================================
 *  SEMUA TEKS HALAMAN EDISI BAHASA INDONESIA ADA DI FILE INI.
 *  (Edisi Inggris: site.en.ts, dibuat dengan `npm run build:en`.)
 *  Ubah isi di sini → jalankan `npm run build` → upload ulang folder out/.
 *
 *  Baris bertanda  // GANTI  adalah konten contoh yang WAJIB disesuaikan
 *  dengan data asli klien sebelum situs dipublikasikan.
 * ============================================================================
 */

import type { ServiceItem, SocialLink, Stat, WhyItem } from "./types";

export const site = {
  /* -------------------------------------------------------------- BAHASA & FORMAT */
  locale: {
    lang: "id",
    openGraph: "id_ID",
    number: "id-ID",
    country: "ID",
    currency: "IDR",
    currencySymbol: "Rp",
    thousands: ".", // pemisah ribuan di teks harga
    timeZone: "Asia/Jakarta",
    /** Aturan nomor telepon formulir: "id" = HP Indonesia, "intl" = nomor internasional. */
    phoneRule: "id" as "id" | "intl",
    formatAddress: (a: { street: string; locality: string; region: string; postalCode: string }) =>
      `${a.street}, ${a.locality} ${a.postalCode}`,
  },

  /* -------------------------------------------------------------- IDENTITAS */
  brand: {
    name: "Rumah Bilas", // GANTI: nama usaha
    shortName: "Bilas", // GANTI: dipakai untuk wordmark raksasa di footer
    wordmarkSize: "", // opsional: ukuran huruf wordmark footer, mis. "26vw"; kosong = ukuran bawaan
    legalName: "Rumah Bilas Laundry", // GANTI
    category: "Laundry & Perawatan Pakaian", // GANTI: bidang usaha
    tagline: "Cucian beres, waktu Anda kembali.", // GANTI: tagline
    summary:
      "Laundry antar-jemput untuk keluarga di Bekasi. Satu mesin untuk satu pelanggan, deterjen aman bayi, dan pakaian kembali terlipat rapi di depan pintu.", // GANTI
    city: "Bekasi", // GANTI: kota/area layanan
    foundedYear: 2019, // GANTI
  },

  /* -------------------------------------------------------------- SEO */
  seo: {
    url: "https://rumahbilas.id", // GANTI: domain final (tanpa garis miring di akhir)
    title: "Rumah Bilas — Laundry Antar-Jemput Premium di Bekasi", // GANTI
    description:
      "Laundry kiloan, setrika, dry cleaning, dan perawatan pakaian bayi dengan antar-jemput gratis di Bekasi. Satu mesin satu pelanggan, selesai 48 jam. Pesan lewat WhatsApp.", // GANTI
    keywords: [
      "laundry Bekasi",
      "laundry antar jemput Bekasi",
      "laundry kiloan Bekasi",
      "dry cleaning Bekasi",
      "laundry pakaian bayi",
    ], // GANTI
  },

  /* -------------------------------------------------------------- KONTAK */
  contact: {
    whatsapp: "6281234567890", // GANTI: nomor WA format 62xxx tanpa + dan spasi
    whatsappDisplay: "0812-3456-7890", // GANTI: nomor WA untuk ditampilkan
    phone: "", // opsional: nomor telepon format +62xxx; kosong = tidak ditampilkan
    phoneDisplay: "", // opsional: nomor telepon untuk ditampilkan
    /** Tujuan tombol utama: "whatsapp" atau "form" (formulir). WhatsApp kosong = selalu formulir. */
    primaryAction: "whatsapp" as "whatsapp" | "form",
    email: "halo@rumahbilas.id", // GANTI: email penerima (tampilan saja; penerima formulir diatur di config.php)
    address: {
      street: "Jl. Kemang Pratama Raya No. 18, Bojong Rawalumbu", // GANTI
      locality: "Bekasi", // GANTI
      region: "Jawa Barat", // GANTI
      postalCode: "17116", // GANTI
      mapsUrl: "https://maps.google.com/?q=Kemang+Pratama+Bekasi", // GANTI: link Google Maps usaha
    },
    hours: [
      { days: "Senin – Sabtu", time: "07.00 – 20.00" }, // GANTI
      { days: "Minggu & libur", time: "08.00 – 17.00" }, // GANTI
    ],
    /** Format schema.org untuk JSON-LD. Samakan dengan jam di atas. */
    openingHoursSchema: ["Mo-Sa 07:00-20:00", "Su 08:00-17:00"], // GANTI
    serviceArea: [
      "Rawalumbu",
      "Bekasi Selatan",
      "Bekasi Timur",
      "Jatiasih",
      "Summarecon",
      "Galaxy",
    ], // GANTI: area antar-jemput
  },

  social: [
    { label: "Instagram", handle: "@rumahbilas", url: "https://instagram.com/rumahbilas", icon: "instagram" }, // GANTI
    { label: "TikTok", handle: "@rumahbilas", url: "https://tiktok.com/@rumahbilas", icon: "tiktok" }, // GANTI
    { label: "Google Maps", handle: "Ulasan kami", url: "https://maps.google.com/?q=Kemang+Pratama+Bekasi", icon: "maps" }, // GANTI
  ] as SocialLink[],

  /* -------------------------------------------------------------- NAVBAR */
  nav: [
    { label: "Layanan", href: "#layanan" },
    { label: "Kenapa Kami", href: "#keunggulan" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" },
  ],
  navCta: "Jadwalkan Jemput",

  /* -------------------------------------------------------------- HERO */
  hero: {
    eyebrow: "Laundry antar-jemput · Bekasi", // GANTI
    // Headline maks. 10 kata. Kata di `headlineAccent` ditampilkan miring berwarna.
    headlineLead: "Akhir pekan untuk", // GANTI
    headlineAccent: "keluarga,", // GANTI
    headlineTail: "cucian biar kami.", // GANTI
    subheadline:
      "Kami jemput cucian di depan pintu, mencucinya terpisah dari pelanggan lain dengan deterjen yang aman untuk kulit bayi, lalu mengantarnya kembali dalam keadaan wangi dan terlipat rapi.", // GANTI
    primaryCta: "Jadwalkan Jemput via WhatsApp",
    primaryCtaMessage:
      "Halo Rumah Bilas, saya mau jadwalkan jemput cucian. Alamat saya di: ", // GANTI
    secondaryCta: "Lihat Layanan",
    trustBadge: { rating: "4.9", label: "dari 860+ ulasan Google" }, // GANTI
    // Nama file foto di folder assets/ (tanpa ekstensi), mis. "hero".
    // Kosongkan ("") untuk memakai komposisi ilustrasi bawaan.
    photo: "", // GANTI: isi "hero" jika menaruh assets/hero.jpg
    photoAlt: "Tumpukan pakaian bersih terlipat rapi", // GANTI
    tag: {
      code: "No. 2481", // contoh label pesanan di ilustrasi
      title: "Siap diantar",
      note: "Hari ini · 16.00",
    },
    stamp: "Dicuci terpisah · Wangi tahan lama · ", // teks stempel bulat berputar
  },

  /* -------------------------------------------------------------- ANGKA */
  stats: [
    { value: 7, suffix: " tahun", label: "melayani keluarga Bekasi sejak 2019" }, // GANTI
    { value: 2300, suffix: "+", label: "keluarga langganan aktif" }, // GANTI
    { value: 48, suffix: " ton", label: "cucian selesai tahun ini" }, // GANTI
    { value: 4.9, suffix: "/5", label: "rating rata-rata di Google", decimals: 1 }, // GANTI
  ] as Stat[],

  /* -------------------------------------------------------------- LAYANAN */
  services: {
    eyebrow: "Layanan",
    title: "Satu tempat untuk semua cucian rumah.",
    intro:
      "Harga jujur, tanpa biaya tersembunyi. Semua layanan termasuk antar-jemput gratis untuk pesanan minimal 5 kg di area kami.", // GANTI
    items: [
      {
        name: "Cuci Lipat Kiloan", // GANTI
        icon: "washing",
        price: "Rp9.000", // GANTI
        unit: "/kg",
        description:
          "Cucian harian keluarga dicuci di mesin khusus Anda, dikeringkan, lalu dilipat per jenis supaya gampang langsung masuk lemari.", // GANTI
        points: ["Satu mesin satu pelanggan", "Pewangi bisa pilih", "Selesai 48 jam"], // GANTI
        featured: true,
        badge: "Paling laris", // GANTI
      },
      {
        name: "Cuci Setrika Premium", // GANTI
        icon: "shirt",
        price: "Rp13.000", // GANTI
        unit: "/kg",
        description:
          "Kemeja kerja dan seragam sekolah disetrika uap, digantung, dan dikemas agar tidak kusut lagi di jalan.", // GANTI
      },
      {
        name: "Perawatan Pakaian Bayi", // GANTI
        icon: "baby",
        price: "Rp15.000", // GANTI
        unit: "/kg",
        description:
          "Deterjen hipoalergenik tanpa pewarna, dibilas dua kali, dan dicuci di mesin yang terpisah dari pakaian dewasa.", // GANTI
      },
      {
        name: "Dry Cleaning", // GANTI
        icon: "sparkles",
        price: "Rp25.000", // GANTI
        unit: "/pcs",
        description: "Jas, kebaya, gaun, dan bahan halus lainnya dirawat tanpa air supaya warna dan bentuknya tetap terjaga.", // GANTI
      },
      {
        name: "Bed Cover & Sprei", // GANTI
        icon: "bed",
        price: "Rp35.000", // GANTI
        unit: "/set",
        description: "Dicuci dengan air panas untuk membasmi tungau. Kembali lembut, kering sempurna, dan siap dipakai malam itu juga.", // GANTI
      },
      {
        name: "Cuci Sepatu & Tas", // GANTI
        icon: "footprints",
        price: "Rp45.000", // GANTI
        unit: "/pasang",
        description: "Dibersihkan manual, dihilangkan baunya, dan dikeringkan perlahan. Sneakers, kanvas, sampai kulit.", // GANTI
      },
    ] as ServiceItem[],
    askLabel: "Tanya layanan ini",
    askMessage: (service: string) =>
      `Halo Rumah Bilas, saya mau tanya soal layanan *${service}*. Apakah bisa dijemput hari ini?`, // GANTI
    areaLabel: "Area antar-jemput:",
  },

  /* -------------------------------------------------------------- KEUNGGULAN */
  why: {
    eyebrow: "Kenapa Rumah Bilas",
    title: "Kami merawat cucian Anda seperti cucian di rumah sendiri.",
    intro:
      "Kami tidak mengejar kiloan sebanyak-banyaknya. Kami mengejar momen saat Anda membuka plastik cucian dan langsung tersenyum.", // GANTI
    items: [
      {
        icon: "washing",
        title: "Satu mesin, satu keluarga",
        text: "Cucian Anda tidak pernah dicampur dengan milik orang lain. Setiap pesanan punya label dan mesin sendiri dari awal sampai akhir.", // GANTI
      },
      {
        icon: "truck",
        title: "Antar-jemput gratis",
        text: "Untuk pesanan minimal 5 kg dalam radius 7 km. Pilih jam jemput lewat WhatsApp, kurir kami yang datang.", // GANTI
      },
      {
        icon: "leaf",
        title: "Aman untuk kulit bayi",
        text: "Deterjen hipoalergenik dan pewangi lembut yang sudah lolos uji dermatologi. Aman untuk kulit sensitif.", // GANTI
      },
      {
        icon: "shield",
        title: "Garansi cuci ulang",
        text: "Masih ada noda yang tertinggal? Kami cuci ulang gratis dalam 3 hari. Pakaian yang rusak di tangan kami, kami ganti.", // GANTI
      },
    ] as WhyItem[],
    quote: {
      text: "Rumah tangga sudah cukup sibuk. Biar urusan cucian jadi satu hal yang tidak perlu Anda pikirkan.", // GANTI
      author: "Dewi Anggraini, pendiri Rumah Bilas", // GANTI
    },
  },

  /* -------------------------------------------------------------- TESTIMONI */
  testimonials: {
    eyebrow: "Kata pelanggan",
    title: "Dipercaya ribuan keluarga di Bekasi.",
    /** Sapaan yang dilewati saat mengambil inisial nama. */
    honorific: /^(Ibu|Bpk\.?|Pak)\s+/i,
    items: [
      {
        quote:
          "Sejak punya bayi, cucian rasanya tidak ada habisnya. Sekarang tinggal chat, dijemput, dan dua hari kemudian datang wangi dan terlipat per baju. Popok kain anak saya juga aman, tidak ada ruam.", // GANTI
        name: "Nadia Pratiwi", // GANTI
        city: "Summarecon Bekasi", // GANTI
        rating: 5,
        service: "Perawatan Pakaian Bayi",
      },
      {
        quote:
          "Kemeja kerja suami rapi seperti baru dari toko. Yang paling saya suka, cucian kami tidak dicampur dengan punya orang lain. Jadi tenang.", // GANTI
        name: "Rina & Adit", // GANTI
        city: "Jatiasih", // GANTI
        rating: 5,
        service: "Cuci Setrika Premium",
      },
      {
        quote:
          "Kurirnya selalu tepat waktu dan ramah. Bed cover tebal pun kering sempurna, tidak bau apek. Sudah langganan hampir tiga tahun.", // GANTI
        name: "Ibu Sari Wulandari", // GANTI
        city: "Galaxy, Bekasi Selatan", // GANTI
        rating: 5,
        service: "Bed Cover & Sprei",
      },
      {
        quote:
          "Kebaya wisuda saya sempat kena noda kopi. Saya kira sudah tidak tertolong, ternyata bersih tanpa bekas. Terima kasih Rumah Bilas!", // GANTI
        name: "Ayu Lestari", // GANTI
        city: "Rawalumbu", // GANTI
        rating: 5,
        service: "Dry Cleaning",
      },
    ],
  },

  /* -------------------------------------------------------------- FAQ */
  faq: {
    eyebrow: "Pertanyaan umum",
    title: "Yang sering ditanyakan.",
    intro: "Belum menemukan jawabannya? Chat kami saja, biasanya kami balas dalam 5 menit.", // GANTI
    items: [
      {
        q: "Berapa minimal order untuk antar-jemput gratis?", // GANTI
        a: "Minimal 5 kg atau Rp50.000 untuk alamat dalam radius 7 km dari outlet kami di Rawalumbu. Di luar radius tersebut, ongkos kirimnya mulai Rp10.000.", // GANTI
      },
      {
        q: "Berapa lama cucian selesai?", // GANTI
        a: "Layanan reguler selesai dalam 48 jam. Kalau butuh lebih cepat, tersedia layanan ekspres 6 jam dengan tambahan Rp5.000/kg untuk pesanan yang masuk sebelum pukul 12.00.", // GANTI
      },
      {
        q: "Bagaimana jika ada pakaian yang rusak atau hilang?", // GANTI
        a: "Setiap pesanan kami catat per helai saat dijemput. Jika ada yang rusak atau hilang karena kelalaian kami, kami ganti hingga 10× biaya cuci item tersebut, maksimal Rp1.000.000 per item.", // GANTI
      },
      {
        q: "Pembayarannya bisa lewat apa saja?", // GANTI
        a: "Bisa tunai saat cucian diantar, transfer bank, QRIS, atau dompet digital. Pelanggan langganan juga bisa memakai sistem deposit dengan bonus saldo.", // GANTI
      },
    ],
  },

  /* -------------------------------------------------------------- CTA & KONTAK */
  contactSection: {
    eyebrow: "Mulai sekarang",
    title: "Taruh keranjangnya. Sisanya urusan kami.",
    intro:
      "Isi formulir singkat ini dan tim kami akan menghubungi Anda lewat WhatsApp dalam jam kerja untuk menjadwalkan penjemputan.", // GANTI
    formBadge: "Dibalas < 1 jam kerja", // GANTI
    formTitle: "Kirim pesan singkat",
    formNote: "Semua kolom wajib diisi.",
    form: {
      nameLabel: "Nama lengkap",
      namePlaceholder: "mis. Nadia Pratiwi",
      phoneLabel: "Nomor WhatsApp",
      phonePlaceholder: "0812 3456 7890",
      messageLabel: "Pesan",
      messagePlaceholder: "Mau jemput cucian ± 7 kg besok pagi di Perumahan…",
      submit: "Kirim pesan",
      sending: "Mengirim…",
      successTitle: "Pesan terkirim. Terima kasih!",
      successText: "Kami akan menghubungi Anda lewat WhatsApp secepatnya. Mau lebih cepat? Lanjutkan chat sekarang.",
      successCta: "Lanjut chat WhatsApp",
      errorTitle: "Pesan belum terkirim",
      errorFallback: "Koneksi sedang bermasalah. Coba lagi, atau langsung chat kami di WhatsApp.",
      retry: "Coba lagi",
      privacy: "Data Anda hanya dipakai untuk menghubungi Anda kembali. Tidak ada spam.",
    },
  },

  /* -------------------------------------------------------------- FOOTER */
  footer: {
    note: "Dibuat dengan rapi, seperti lipatan cucian kami.", // GANTI (opsional)
  },

  /* -------------------------------------------------------------- 404 */
  notFound: {
    title: "Halaman ini sepertinya ikut tercuci.",
    text: "Tautan yang Anda buka tidak tersedia atau sudah dipindahkan. Silakan kembali ke beranda, atau chat kami jika butuh bantuan.",
  },

  floatingWhatsApp: {
    label: "Chat WhatsApp",
    message: "Halo Rumah Bilas, saya mau tanya-tanya dulu soal layanan laundry.", // GANTI
  },

  /* -------------------------------------------------------------- TEKS ANTARMUKA (jarang perlu diubah) */
  ui: {
    /** id section = tautan jangkar (#...). Samakan dengan `nav` di atas. */
    ids: {
      main: "konten",
      hero: "beranda",
      services: "layanan",
      why: "keunggulan",
      testimonials: "testimoni",
      faq: "faq",
      contact: "kontak",
      form: "formulir",
      business: "bisnis",
    },
    skipToContent: "Lewati ke konten",
    mainNav: "Navigasi utama",
    backToTop: "kembali ke atas",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    mobileMenu: "Menu",
    mobileCta: "Jadwalkan Jemput via WhatsApp",
    statsLabel: "Angka kepercayaan",
    from: "mulai",
    outOfFive: "dari 5,",
    ratingLabel: (rating: number) => `Rating ${rating} dari 5`,
    previousReview: "Testimoni sebelumnya",
    nextReview: "Testimoni berikutnya",
    reviewList: "Daftar testimoni. Geser ke samping untuk melihat lainnya.",
    askVia: " (WhatsApp)", // akhiran label tombol tanya untuk pembaca layar
    askDirectly: "Tanya langsung",
    address: "Alamat",
    hours: "Jam buka",
    email: "Email",
    social: "Media sosial",
    whatsappWith: "dengan",
    catalogName: "Layanan",
    footer: {
      navLabel: "Menu footer",
      menu: "Menu",
      contact: "Kontak",
      follow: "Ikuti kami",
      rights: "Seluruh hak cipta dilindungi.",
    },
    form: {
      nameShort: "Mohon isi nama Anda (min. 2 huruf).",
      nameLong: "Nama terlalu panjang (maks. 80 karakter).",
      nameInvalid: "Nama hanya boleh berisi huruf, angka, dan tanda baca sederhana.",
      phoneInvalid: "Nomor WhatsApp belum valid. Contoh: 0812 3456 7890.",
      messageShort: "Ceritakan sedikit kebutuhan Anda (min. 10 karakter).",
      messageLong: "Pesan terlalu panjang (maks. 1.500 karakter).",
      honeypot: "Jangan diisi",
      another: "Kirim pesan lain",
      sendViaWhatsApp: "Kirim lewat WhatsApp",
      call: "Telepon",
      followUp: (brand: string, v: { name: string; phone: string; message: string }) =>
        `Halo ${brand}, saya *${v.name}* (WA: ${v.phone}).\n` +
        `Saya baru saja mengirim pesan lewat website:\n\n_${v.message}_\n\nTerima kasih!`,
    },
    notFound: {
      metaTitle: "Halaman tidak ditemukan",
      home: "beranda",
      back: "Kembali ke beranda",
      contact: "Chat WhatsApp",
    },
    ogRating: (rating: string) => `Rating ${rating} di Google`,
  },
};
