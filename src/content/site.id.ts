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
    name: "Kopi Lereng", // GANTI: nama usaha
    shortName: "Lereng", // GANTI: dipakai untuk wordmark raksasa di footer
    wordmarkSize: "", // opsional: ukuran huruf wordmark footer, mis. "26vw"; kosong = ukuran bawaan
    legalName: "Kopi Lereng Roastery", // GANTI
    category: "Kedai Kopi & Roastery", // GANTI: bidang usaha
    tagline: "Kopi jujur dari lereng gunung.", // GANTI: tagline
    summary:
      "Kedai kopi dan roastery kecil di Cigadung, Bandung. Biji dibeli langsung dari petani, disangrai sendiri setiap minggu, dan diseduh pelan oleh barista yang hafal pesanan Anda.", // GANTI
    city: "Bandung", // GANTI: kota/area layanan
    foundedYear: 2018, // GANTI
    /** Tipe usaha untuk Google (schema.org), mis. CafeOrCoffeeShop, Bakery, Restaurant. */
    schemaType: "CafeOrCoffeeShop", // GANTI jika bidang usaha berbeda
    servesCuisine: ["Kopi", "Pastry"], // GANTI / kosongkan jika bukan usaha makanan-minuman
  },

  /* -------------------------------------------------------------- SEO */
  seo: {
    url: "https://kopilereng.id", // GANTI: domain final (tanpa garis miring di akhir)
    title: "Kopi Lereng — Kedai Kopi & Roastery di Cigadung, Bandung", // GANTI
    description:
      "Kopi susu gula aren, manual brew single origin, dan biji kopi sangrai segar dari petani Gayo, Kintamani, hingga Flores. Ngopi di Cigadung atau pesan antar lewat WhatsApp.", // GANTI
    keywords: [
      "kedai kopi Bandung",
      "coffee shop Cigadung",
      "roastery Bandung",
      "biji kopi sangrai Bandung",
      "kopi susu literan Bandung",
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
    email: "halo@kopilereng.id", // GANTI: email penerima (tampilan saja; penerima formulir diatur di config.php)
    address: {
      street: "Jl. Cigadung Raya Barat No. 24, Cigadung", // GANTI
      locality: "Bandung", // GANTI
      region: "Jawa Barat", // GANTI
      postalCode: "40191", // GANTI
      mapsUrl: "https://maps.google.com/?q=Cigadung+Raya+Barat+Bandung", // GANTI: link Google Maps usaha
    },
    hours: [
      { days: "Senin – Jumat", time: "07.00 – 22.00" }, // GANTI
      { days: "Sabtu & Minggu", time: "08.00 – 23.00" }, // GANTI
    ],
    /** Format schema.org untuk JSON-LD. Samakan dengan jam di atas. */
    openingHoursSchema: ["Mo-Fr 07:00-22:00", "Sa-Su 08:00-23:00"], // GANTI
    serviceArea: ["Cigadung", "Dago", "Sukaluyu", "Cikutra", "Sadang Serang", "Dipatiukur"], // GANTI: area antar
  },

  social: [
    { label: "Instagram", handle: "@kopilereng", url: "https://instagram.com/kopilereng", icon: "instagram" }, // GANTI
    { label: "TikTok", handle: "@kopilereng", url: "https://tiktok.com/@kopilereng", icon: "tiktok" }, // GANTI
    { label: "Google Maps", handle: "Ulasan kami", url: "https://maps.google.com/?q=Cigadung+Raya+Barat+Bandung", icon: "maps" }, // GANTI
  ] as SocialLink[],

  /* -------------------------------------------------------------- NAVBAR */
  nav: [
    { label: "Menu", href: "#menu" },
    { label: "Cerita Kami", href: "#cerita" },
    { label: "Ulasan", href: "#ulasan" },
    { label: "FAQ", href: "#faq" },
    { label: "Kunjungi", href: "#kontak" },
  ],
  navCta: "Pesan Sekarang",

  /* -------------------------------------------------------------- HERO */
  hero: {
    eyebrow: "Kedai kopi & roastery · Cigadung, Bandung", // GANTI
    // Headline maks. 10 kata. Kata di `headlineAccent` ditampilkan miring (serif) berwarna.
    headlineLead: "Kopi jujur dari", // GANTI
    headlineAccent: "lereng gunung,", // GANTI
    headlineTail: "diseduh pelan di Bandung.", // GANTI
    subheadline:
      "Kami membeli biji langsung dari petani, menyangrainya sendiri setiap Senin, lalu menyeduhnya untuk Anda. Ngopi santai di kedai, atau pesan antar ke rumah dan kantor.", // GANTI
    primaryCta: "Pesan via WhatsApp",
    primaryCtaMessage: "Halo Kopi Lereng, saya mau pesan: ", // GANTI
    secondaryCta: "Lihat Menu",
    trustBadge: { rating: "4,8", label: "dari 1.200+ ulasan Google" }, // GANTI
    /** Resep seduh yang tampil di badge hero (dekoratif). */
    brewSpec: [
      { value: "1:15", label: "rasio" },
      { value: "92°", label: "suhu" },
      { value: "3'00\"", label: "waktu" },
    ], // GANTI (opsional)
    // Nama file foto di folder assets/ (tanpa ekstensi), mis. "hero".
    // Kosongkan ("") untuk memakai komposisi ilustrasi bawaan.
    photo: "", // GANTI: isi "hero" jika menaruh assets/hero.jpg
    photoAlt: "Secangkir kopi susu dengan latte art di meja kayu", // GANTI
    /** Kartu profil biji di ilustrasi hero. */
    roastCard: {
      code: "Lot 07 · Minggu ini", // GANTI
      origin: "Gayo Wine", // GANTI
      rows: [
        { k: "Ketinggian", v: "1.450 mdpl" },
        { k: "Proses", v: "Natural" },
        { k: "Catatan", v: "Stroberi · Kakao" },
      ], // GANTI
      roastLevel: 2, // 1 (terang) – 5 (gelap)
    },
    seal: "Disangrai tiap Senin · Biji selalu segar · ", // teks segel bergerigi yang berputar
  },

  /* -------------------------------------------------------------- PITA ASAL BIJI */
  marquee: ["Gayo", "Kintamani", "Toraja Sapan", "Java Preanger", "Flores Bajawa", "Kerinci", "Malabar"], // GANTI

  /* -------------------------------------------------------------- ANGKA */
  stats: [
    { value: 8, suffix: " tahun", label: "menyeduh di Cigadung sejak 2018" }, // GANTI
    { value: 14, suffix: " petani", label: "mitra langsung di 6 daerah" }, // GANTI
    { value: 350, suffix: "+", label: "cangkir disajikan setiap hari" }, // GANTI
    { value: 4.8, suffix: "/5", label: "rating rata-rata di Google", decimals: 1 }, // GANTI
  ] as Stat[],

  /* -------------------------------------------------------------- MENU (LAYANAN) */
  services: {
    eyebrow: "Menu",
    title: "Sedikit menu, semuanya kami seriusi.",
    intro:
      "Harga sudah termasuk pajak. Semua menu bisa dinikmati di kedai, dibawa pulang, atau diantar ke area sekitar Cigadung.", // GANTI
    items: [
      {
        name: "Kopi Susu Lereng", // GANTI
        icon: "cup",
        price: "Rp24.000", // GANTI
        unit: "/gelas",
        description:
          "Double shot espresso house blend, susu segar dari peternakan Lembang, dan gula aren cair yang kami masak sendiri setiap pagi.", // GANTI
        points: ["Gula aren asli, tanpa perisa", "Bisa less sugar atau oat milk", "Tersedia panas & dingin"], // GANTI
        featured: true,
        badge: "Paling dicari", // GANTI
      },
      {
        name: "Espresso & Americano", // GANTI
        icon: "coffee",
        price: "Rp20.000", // GANTI
        unit: "/gelas",
        description: "Pakai house blend Gayo–Preanger dengan rasa cokelat dan karamel. Pahitnya bersih, ujungnya manis.", // GANTI
      },
      {
        name: "Manual Brew Single Origin", // GANTI
        icon: "bean",
        price: "Rp28.000", // GANTI
        unit: "/gelas",
        description: "V60 atau Kalita dengan biji pilihan minggu ini. Barista kami akan menjelaskan rasa tiap biji kalau Anda mau tahu.", // GANTI
      },
      {
        name: "Kopi Susu Literan", // GANTI
        icon: "milk",
        price: "Rp85.000", // GANTI
        unit: "/liter",
        description: "Untuk stok di kulkas rumah atau rapat kantor. Tahan 3 hari di kulkas, tinggal tuang ke gelas berisi es.", // GANTI
      },
      {
        name: "Biji Kopi Sangrai", // GANTI
        icon: "package",
        price: "Rp95.000", // GANTI
        unit: "/200 g",
        description: "Disangrai setiap Senin dan bisa digiling sesuai alat seduh Anda. Tanggal sangrai tertera di setiap kemasan.", // GANTI
      },
      {
        name: "Pastry & Roti Harian", // GANTI
        icon: "croissant",
        price: "Rp18.000", // GANTI
        unit: "/pcs",
        description: "Croissant mentega, banana bread, dan cinnamon roll dari dapur kami sendiri. Dipanggang setiap pagi.", // GANTI
      },
      {
        name: "Coffee Cart untuk Acara", // GANTI
        icon: "truck",
        price: "Rp2.500.000", // GANTI
        unit: "/acara",
        description: "Bar kopi keliling dengan dua barista untuk 100 cangkir. Cocok untuk acara kantor, pernikahan, dan arisan.", // GANTI
      },
    ] as ServiceItem[],
    askLabel: "Tanya menu ini",
    featuredLabel: "Signature",
    askMessage: (item: string) => `Halo Kopi Lereng, saya mau tanya soal *${item}*. Bisa dipesan untuk diambil atau diantar hari ini?`, // GANTI
    areaLabel: "Antar ke area:",
  },

  /* -------------------------------------------------------------- CERITA / KEUNGGULAN */
  why: {
    eyebrow: "Cerita kami",
    title: "Dari kebun ke cangkir, tanpa jalan pintas.",
    intro:
      "Setiap cangkir melewati empat tangan yang sama-sama peduli. Kami kenal petaninya, kami sangrai bijinya, dan kami seduh untuk Anda.", // GANTI
    items: [
      {
        icon: "sprout",
        title: "Dibeli langsung dari petani",
        text: "Kami datang ke kebun setiap musim panen dan membayar di atas harga pasar, supaya petani mau terus merawat kualitas.", // GANTI
      },
      {
        icon: "flame",
        title: "Disangrai sendiri tiap Senin",
        text: "Kami menyangrai dalam jumlah kecil, jadi biji yang Anda minum tidak pernah lebih tua dari tiga minggu.", // GANTI
      },
      {
        icon: "award",
        title: "Diseduh barista bersertifikat",
        text: "Resep setiap biji kami kalibrasi setiap pagi. Rasa kopi Anda hari Senin dan hari Sabtu tetap sama.", // GANTI
      },
      {
        icon: "armchair",
        title: "Ruang yang betah ditinggali",
        text: "Wi-Fi kencang, colokan di setiap meja, dan teras berpohon untuk Anda yang mau kerja atau sekadar mengobrol lama.", // GANTI
      },
    ] as WhyItem[],
    quote: {
      text: "Kopi yang enak itu sederhana: biji yang dirawat, petani yang dihargai, dan barista yang mau mendengarkan.", // GANTI
      author: "Raka Aditya, pendiri & head roaster", // GANTI
    },
  },

  /* -------------------------------------------------------------- TESTIMONI */
  testimonials: {
    eyebrow: "Kata pelanggan",
    title: "Catatan kecil dari meja-meja kami.",
    /** Sapaan yang dilewati saat mengambil inisial nama. */
    honorific: /^(Ibu|Bapak|Bpk\.?|Pak)\s+/i,
    items: [
      {
        quote:
          "Kopi susunya tidak kemanisan dan gula arennya benar-benar terasa. Sudah tiga tahun saya mampir setiap pagi sebelum ke kantor, dan baristanya langsung tahu pesanan saya.", // GANTI
        name: "Dimas Prakoso", // GANTI
        city: "Dago, Bandung", // GANTI
        rating: 5,
        service: "Kopi Susu Lereng",
      },
      {
        quote:
          "Tempat kerja favorit saya. Wi-Fi-nya stabil, colokan ada di mana-mana, dan V60 Gayo-nya bikin fokus sampai sore.", // GANTI
        name: "Anisa Rahma", // GANTI
        city: "Sukaluyu", // GANTI
        rating: 5,
        service: "Manual Brew",
      },
      {
        quote:
          "Kami pesan coffee cart untuk resepsi pernikahan. Antrean tamu panjang tapi baristanya tetap ramah dan cepat. Banyak tamu yang menanyakan kopinya dari mana.", // GANTI
        name: "Gilang & Sekar", // GANTI
        city: "Cikutra", // GANTI
        rating: 5,
        service: "Coffee Cart",
      },
      {
        quote:
          "Biji sangrainya selalu segar, tanggal sangrainya jelas. Saya langganan 200 gram tiap dua minggu untuk seduh di rumah.", // GANTI
        name: "Bapak Hendra Wijaya", // GANTI
        city: "Sadang Serang", // GANTI
        rating: 5,
        service: "Biji Kopi Sangrai",
      },
    ],
  },

  /* -------------------------------------------------------------- FAQ */
  faq: {
    eyebrow: "Pertanyaan umum",
    title: "Yang sering ditanyakan.",
    intro: "Belum menemukan jawabannya? Chat kami saja, biasanya kami balas dalam 10 menit.", // GANTI
    items: [
      {
        q: "Apakah bisa reservasi tempat untuk rombongan?", // GANTI
        a: "Bisa, untuk 8 sampai 30 orang di area teras atau ruang belakang. Reservasi lewat WhatsApp minimal sehari sebelumnya, tanpa biaya sewa tempat.", // GANTI
      },
      {
        q: "Apakah bisa pesan antar?", // GANTI
        a: "Bisa. Kurir kami mengantar ke area Cigadung, Dago, dan sekitarnya dengan ongkir mulai Rp8.000. Kami juga tersedia di GoFood dan GrabFood.", // GANTI
      },
      {
        q: "Berapa lama kopi susu literan bisa disimpan?", // GANTI
        a: "Hingga 3 hari di kulkas (suhu 2–5°C) dalam botol tertutup. Kocok sebentar sebelum dituang, karena gula aren bisa mengendap.", // GANTI
      },
      {
        q: "Pembayarannya bisa lewat apa saja?", // GANTI
        a: "Tunai, kartu debit dan kredit, QRIS, atau transfer bank. Untuk coffee cart dan pesanan besar, kami minta uang muka 50%.", // GANTI
      },
    ],
  },

  /* -------------------------------------------------------------- CTA & KONTAK */
  contactSection: {
    eyebrow: "Kunjungi kami",
    title: "Mampir ke kedai, atau kami yang antar.",
    intro:
      "Mau pesan literan untuk kantor, reservasi meja, atau tanya soal coffee cart? Tulis pesan singkat dan kami balas lewat WhatsApp.", // GANTI
    formBadge: "Dibalas < 30 menit", // GANTI
    formTitle: "Kirim pesan singkat",
    formNote: "Semua kolom wajib diisi.",
    form: {
      nameLabel: "Nama lengkap",
      namePlaceholder: "mis. Anisa Rahma",
      phoneLabel: "Nomor WhatsApp",
      phonePlaceholder: "0812 3456 7890",
      messageLabel: "Pesan",
      messagePlaceholder: "Mau pesan 3 liter kopi susu untuk rapat kantor hari Jumat pukul 09.00…",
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
    note: "Diseduh pelan, dibuat dengan sepenuh hati.", // GANTI (opsional)
  },

  /* -------------------------------------------------------------- 404 */
  notFound: {
    title: "Halaman ini sepertinya tumpah.",
    text: "Tautan yang Anda buka tidak tersedia atau sudah dipindahkan. Silakan kembali ke beranda, atau chat kami jika butuh bantuan.",
  },

  floatingWhatsApp: {
    label: "Chat WhatsApp",
    message: "Halo Kopi Lereng, saya mau tanya-tanya dulu soal menu dan pesanan.", // GANTI
  },

  /* -------------------------------------------------------------- TEKS ANTARMUKA (jarang perlu diubah) */
  ui: {
    /** id section = tautan jangkar (#...). Samakan dengan `nav` di atas. */
    ids: {
      main: "konten",
      hero: "beranda",
      services: "menu",
      why: "cerita",
      testimonials: "ulasan",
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
    mobileCta: "Pesan Sekarang via WhatsApp",
    statsLabel: "Angka kepercayaan",
    brewSpecLabel: "Resep seduh hari ini",
    roast: "Sangrai",
    beanOrigins: "Asal biji kopi kami",
    step: "Langkah",
    outOfFive: "dari 5,",
    ratingLabel: (rating: number) => `Rating ${rating} dari 5`,
    previousReview: "Ulasan sebelumnya",
    nextReview: "Ulasan berikutnya",
    reviewList: "Daftar ulasan. Geser ke samping untuk melihat lainnya.",
    askVia: " (WhatsApp)", // akhiran label tombol tanya untuk pembaca layar
    askDirectly: "Tanya langsung",
    address: "Alamat",
    hours: "Jam buka",
    email: "Email",
    social: "Media sosial",
    whatsappWith: "dengan",
    catalogName: "Menu",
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
