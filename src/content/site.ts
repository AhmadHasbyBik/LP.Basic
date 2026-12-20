/**
 * ============================================================================
 *  SEMUA TEKS HALAMAN ADA DI FILE INI.
 *  Ubah isi di sini → jalankan `npm run build` → upload ulang folder out/.
 *
 *  Baris bertanda  // GANTI  adalah konten contoh yang WAJIB disesuaikan
 *  dengan data asli klien sebelum situs dipublikasikan.
 * ============================================================================
 */

export type IconName =
  | "wheat"
  | "croissant"
  | "bread"
  | "cake"
  | "cookie"
  | "gift"
  | "truck"
  | "leaf"
  | "timer"
  | "heart"
  | "egg"
  | "store";

export const site = {
  /* -------------------------------------------------------------- IDENTITAS */
  brand: {
    name: "Ragi Pagi", // GANTI: nama usaha
    shortName: "Ragi Pagi", // GANTI: dipakai untuk wordmark raksasa di footer
    legalName: "Ragi Pagi Bakery", // GANTI
    category: "Toko Roti & Pastry", // GANTI: bidang usaha
    tagline: "Roti hangat, setiap pagi.", // GANTI: tagline
    summary:
      "Toko roti kecil di Jalan Kaliurang, Yogyakarta. Sourdough dengan ragi alami, croissant mentega, dan kue rumahan yang dipanggang setiap pagi tanpa pengawet.", // GANTI
    city: "Yogyakarta", // GANTI: kota/area layanan
    foundedYear: 2020, // GANTI
    /** Tipe usaha untuk Google (schema.org), mis. Bakery, CafeOrCoffeeShop, Restaurant. */
    schemaType: "Bakery", // GANTI jika bidang usaha berbeda
  },

  /* -------------------------------------------------------------- SEO */
  seo: {
    url: "https://ragipagi.id", // GANTI: domain final (tanpa garis miring di akhir)
    title: "Ragi Pagi — Toko Roti Sourdough & Pastry di Yogyakarta", // GANTI
    description:
      "Sourdough ragi alami, croissant mentega, shokupan, dan kue ulang tahun yang dipanggang setiap pagi di Jalan Kaliurang, Yogyakarta. Pesan antar & pre-order lewat WhatsApp.", // GANTI
    keywords: [
      "toko roti Jogja",
      "sourdough Yogyakarta",
      "bakery Jalan Kaliurang",
      "croissant Jogja",
      "kue ulang tahun Jogja",
    ], // GANTI
  },

  /* -------------------------------------------------------------- KONTAK */
  contact: {
    whatsapp: "6281234567890", // GANTI: nomor WA format 62xxx tanpa + dan spasi
    whatsappDisplay: "0812-3456-7890", // GANTI: nomor WA untuk ditampilkan
    email: "halo@ragipagi.id", // GANTI: email penerima (tampilan saja; penerima formulir diatur di config.php)
    address: {
      street: "Jl. Kaliurang KM 6,5 No. 12, Sinduadi, Mlati", // GANTI
      locality: "Sleman", // GANTI
      region: "DI Yogyakarta", // GANTI
      postalCode: "55284", // GANTI
      mapsUrl: "https://maps.google.com/?q=Jalan+Kaliurang+KM+6+Yogyakarta", // GANTI: link Google Maps usaha
    },
    hours: [
      { days: "Selasa – Minggu", time: "06.30 – 19.00" }, // GANTI
      { days: "Senin", time: "Tutup" }, // GANTI
    ],
    /** Format schema.org untuk JSON-LD. Samakan dengan jam di atas. */
    openingHoursSchema: ["Tu-Su 06:30-19:00"], // GANTI
    serviceArea: ["Jalan Kaliurang", "Condongcatur", "Pogung", "Sinduadi", "Kotabaru", "Gejayan"], // GANTI: area antar
  },

  social: [
    { label: "Instagram", handle: "@ragipagi", url: "https://instagram.com/ragipagi", icon: "instagram" }, // GANTI
    { label: "TikTok", handle: "@ragipagi", url: "https://tiktok.com/@ragipagi", icon: "tiktok" }, // GANTI
    { label: "Google Maps", handle: "Ulasan kami", url: "https://maps.google.com/?q=Jalan+Kaliurang+KM+6+Yogyakarta", icon: "maps" }, // GANTI
  ] as const,

  /* -------------------------------------------------------------- NAVBAR */
  nav: [
    { label: "Etalase", href: "#etalase" },
    { label: "Jadwal Oven", href: "#oven" },
    { label: "Ulasan", href: "#ulasan" },
    { label: "FAQ", href: "#faq" },
    { label: "Kunjungi", href: "#kontak" },
  ],
  navCta: "Pesan Roti",

  /* -------------------------------------------------------------- HERO */
  hero: {
    eyebrow: "Toko roti & pastry · Jalan Kaliurang, Jogja", // GANTI
    // Headline maks. 10 kata. Kata di `headlineAccent` ditampilkan dengan huruf tulisan tangan.
    headlineLead: "Roti hangat dari", // GANTI
    headlineAccent: "oven kami,", // GANTI
    headlineTail: "setiap pagi untuk Jogja.", // GANTI
    subheadline:
      "Adonan kami istirahat semalaman dengan ragi alami, lalu dipanggang sebelum matahari terbit. Mampir selagi hangat, atau pesan dan kami antar ke rumah Anda.", // GANTI
    primaryCta: "Pesan via WhatsApp",
    primaryCtaMessage: "Halo Ragi Pagi, saya mau pesan: ", // GANTI
    secondaryCta: "Lihat Etalase",
    trustBadge: { rating: "4,9", label: "dari 900+ ulasan Google" }, // GANTI
    /** Janji singkat yang tampil di bawah tombol hero. */
    promises: ["Tanpa pengawet", "Ragi alami", "Dipanggang hari ini"], // GANTI
    // Nama file foto di folder assets/ (tanpa ekstensi), mis. "hero".
    // Kosongkan ("") untuk memakai komposisi ilustrasi bawaan.
    photo: "", // GANTI: isi "hero" jika menaruh assets/hero.jpg
    photoAlt: "Roti sourdough, baguette, dan croissant di atas kain kotak-kotak", // GANTI
    /** Kartu "keluar oven berikutnya" di ilustrasi hero (dekoratif). */
    ovenCard: { label: "Keluar oven berikutnya", time: "09.00", item: "Croissant mentega" }, // GANTI
    sticker: { top: "100%", bottom: "ragi alami" }, // stiker bulat di ilustrasi
  },

  /* -------------------------------------------------------------- ANGKA */
  stats: [
    { value: 6, suffix: " tahun", label: "memanggang di Jalan Kaliurang sejak 2020" }, // GANTI
    { value: 48, suffix: " jam", label: "fermentasi alami untuk setiap sourdough" }, // GANTI
    { value: 900, suffix: "+", label: "roti keluar oven setiap hari" }, // GANTI
    { value: 4.9, suffix: "/5", label: "rating rata-rata di Google", decimals: 1 }, // GANTI
  ],

  /* -------------------------------------------------------------- ETALASE (LAYANAN) */
  services: {
    eyebrow: "Etalase",
    title: "Roti yang kami banggakan setiap hari.",
    intro:
      "Stok terbatas karena kami memanggang dalam jumlah kecil. Supaya tidak kehabisan, pesan dulu lewat WhatsApp lalu ambil di toko atau kami antar.", // GANTI
    items: [
      {
        name: "Sourdough Country Loaf", // GANTI
        icon: "bread",
        price: "Rp65.000", // GANTI
        unit: "/loaf",
        description:
          "Kulitnya renyah, bagian dalamnya lembap dan berpori. Difermentasi 48 jam dengan ragi alami yang sudah kami rawat sejak 2020.", // GANTI
        points: ["Ragi alami, tanpa ragi instan", "Tepung, air, garam. Itu saja", "Tahan 4 hari di suhu ruang"], // GANTI
        featured: true,
        badge: "Andalan kami", // GANTI
      },
      {
        name: "Croissant Mentega", // GANTI
        icon: "croissant",
        price: "Rp22.000", // GANTI
        unit: "/pcs",
        description: "Dibuat dengan 27 lapisan mentega Prancis. Kulitnya rontok saat digigit, persis seperti seharusnya.", // GANTI
      },
      {
        name: "Shokupan Susu", // GANTI
        icon: "wheat",
        price: "Rp45.000", // GANTI
        unit: "/loaf",
        description: "Roti tawar Jepang yang lembut seperti kapas. Enak dimakan langsung atau dijadikan toast.", // GANTI
      },
      {
        name: "Cinnamon Roll", // GANTI
        icon: "cookie",
        price: "Rp25.000", // GANTI
        unit: "/pcs",
        description: "Gulungan kayu manis dan gula aren dengan krim keju di atasnya. Paling enak dihangatkan 10 detik.", // GANTI
      },
      {
        name: "Kue Ulang Tahun", // GANTI
        icon: "cake",
        price: "Rp280.000", // GANTI
        unit: "/18 cm",
        description: "Sponge lembut dengan krim segar dan buah musiman. Pesan paling lambat 2 hari sebelumnya.", // GANTI
      },
    ] as {
      name: string;
      icon: IconName;
      price: string;
      unit: string;
      description: string;
      points?: string[];
      featured?: boolean;
      badge?: string;
    }[],
    askLabel: "Pesan",
    askMessage: (item: string) => `Halo Ragi Pagi, saya mau pesan *${item}*. Masih tersedia untuk hari ini?`, // GANTI
    areaLabel: "Antar ke area:",
    /** Banner pesanan khusus di bawah etalase. */
    banner: {
      title: "Hampers, snack box & pesanan acara", // GANTI
      text: "Mulai Rp175.000 per box, bisa dikustom dengan kartu ucapan. Pesan minimal 3 hari sebelumnya.", // GANTI
      cta: "Tanya pesanan khusus",
      message: "Halo Ragi Pagi, saya mau tanya soal hampers / snack box untuk acara.", // GANTI
    },
  },

  /* -------------------------------------------------------------- JADWAL OVEN + KEUNGGULAN */
  why: {
    eyebrow: "Dari dapur kami",
    title: "Datang di jam yang tepat, rotinya masih hangat.",
    intro:
      "Kami memanggang beberapa kali sehari, jadi rak etalase selalu terisi roti yang baru keluar oven. Ini jadwal tetap kami.", // GANTI
    /** Jadwal keluar oven (jam WIB, format "HH.MM"). Jadwal berikutnya ditandai otomatis. */
    schedule: [
      { time: "06.30", item: "Sourdough & baguette" },
      { time: "09.00", item: "Croissant & pain au chocolat" },
      { time: "11.00", item: "Shokupan & roti sobek" },
      { time: "15.00", item: "Cinnamon roll & roti manis" },
    ], // GANTI
    items: [
      {
        icon: "leaf",
        title: "Tanpa pengawet & pelembut",
        text: "Hanya tepung, air, garam, mentega, dan waktu. Roti kami memang lebih cepat basi, dan itu tandanya alami.", // GANTI
      },
      {
        icon: "timer",
        title: "Fermentasi pelan 48 jam",
        text: "Proses yang panjang membuat roti lebih harum, lebih mudah dicerna, dan rasanya sedikit asam yang segar.", // GANTI
      },
      {
        icon: "egg",
        title: "Bahan lokal pilihan",
        text: "Telur dari peternak di Kaliurang, susu segar Boyolali, dan gula aren dari Kulon Progo.", // GANTI
      },
      {
        icon: "heart",
        title: "Sisa hari ini untuk berbagi",
        text: "Roti yang tidak terjual sore hari kami bagikan ke panti asuhan di sekitar toko. Tidak ada yang terbuang.", // GANTI
      },
    ] as { icon: IconName; title: string; text: string }[],
    quote: {
      text: "Roti yang baik tidak bisa diburu-buru. Kami hanya menunggu, dan membiarkan ragi bekerja.", // GANTI
      author: "Laras Wening, pendiri & kepala baker", // GANTI
    },
  },

  /* -------------------------------------------------------------- TESTIMONI */
  testimonials: {
    eyebrow: "Kata pelanggan",
    title: "Yang datang pagi-pagi demi roti hangat.",
    items: [
      {
        quote:
          "Sourdough-nya juara. Kulitnya krispi, dalamnya lembap, dan rasa asamnya pas. Saya rela antre jam setengah tujuh setiap Sabtu supaya kebagian.", // GANTI
        name: "Arya Nugraha", // GANTI
        city: "Condongcatur", // GANTI
        rating: 5,
        service: "Sourdough",
      },
      {
        quote: "Croissant terenak di Jogja. Lapisannya banyak sekali dan rasa menteganya kuat.", // GANTI
        name: "Maya Kartika", // GANTI
        city: "Pogung", // GANTI
        rating: 5,
        service: "Croissant",
      },
      {
        quote:
          "Pesan kue ulang tahun untuk anak saya. Tidak terlalu manis, krimnya ringan, dan buahnya segar. Semua tamu minta nomor tokonya.", // GANTI
        name: "Ibu Ratna Sari", // GANTI
        city: "Kotabaru", // GANTI
        rating: 5,
        service: "Kue Ulang Tahun",
      },
      {
        quote:
          "Langganan shokupan tiap minggu untuk sarapan keluarga. Anak-anak suka karena lembut sekali, bahkan tanpa selai.", // GANTI
        name: "Dedi & Wulan", // GANTI
        city: "Sinduadi", // GANTI
        rating: 5,
        service: "Shokupan",
      },
    ],
  },

  /* -------------------------------------------------------------- FAQ */
  faq: {
    eyebrow: "Pertanyaan umum",
    title: "Yang sering ditanyakan.",
    intro: "Belum menemukan jawabannya? Chat kami saja, biasanya kami balas dalam 15 menit.", // GANTI
    items: [
      {
        q: "Bisa pre-order supaya tidak kehabisan?", // GANTI
        a: "Bisa, dan sangat kami sarankan untuk sourdough dan croissant. Pesan lewat WhatsApp paling lambat pukul 20.00 sehari sebelumnya, lalu ambil di toko atau kami antar.", // GANTI
      },
      {
        q: "Berapa lama roti bisa disimpan?", // GANTI
        a: "Sourdough tahan 4 hari di suhu ruang dalam kantong kain. Roti lain sebaiknya habis dalam 2 hari, atau simpan di freezer hingga 1 bulan lalu panggang sebentar sebelum dimakan.", // GANTI
      },
      {
        q: "Apakah bisa pesan antar?", // GANTI
        a: "Bisa. Kurir kami mengantar ke area Jalan Kaliurang dan sekitarnya dengan ongkir mulai Rp8.000. Kami juga tersedia di GoFood, GrabFood, dan ShopeeFood.", // GANTI
      },
      {
        q: "Apakah semua bahannya halal?", // GANTI
        a: "Semua bahan yang kami gunakan halal dan kami tidak memakai alkohol, termasuk untuk perisa. Dapur kami tidak mengolah daging babi.", // GANTI
      },
      {
        q: "Bisa pesan kue dengan desain sendiri?", // GANTI
        a: "Bisa. Kirim referensi desain lewat WhatsApp minimal 3 hari sebelumnya. Harga mulai Rp280.000 untuk ukuran 18 cm, tergantung tingkat kerumitan.", // GANTI
      },
    ],
  },

  /* -------------------------------------------------------------- CTA & KONTAK */
  contactSection: {
    eyebrow: "Kunjungi kami",
    title: "Mampir selagi hangat, atau kami yang antar.",
    intro:
      "Mau pre-order, pesan kue ulang tahun, atau tanya hampers? Tulis pesan singkat dan kami balas lewat WhatsApp.", // GANTI
    formBadge: "Dibalas < 15 menit", // GANTI
    formTitle: "Kirim pesan singkat",
    formNote: "Semua kolom wajib diisi.",
    form: {
      nameLabel: "Nama lengkap",
      namePlaceholder: "mis. Maya Kartika",
      phoneLabel: "Nomor WhatsApp",
      phonePlaceholder: "0812 3456 7890",
      messageLabel: "Pesan",
      messagePlaceholder: "Mau pre-order 2 sourdough dan 6 croissant untuk Sabtu pagi, diambil jam 08.00…",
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
    note: "Dipanggang dengan sabar, dibuat dengan sepenuh hati.", // GANTI (opsional)
  },

  /* -------------------------------------------------------------- 404 */
  notFound: {
    title: "Halaman ini sepertinya belum mengembang.",
    text: "Tautan yang Anda buka tidak tersedia atau sudah dipindahkan. Silakan kembali ke beranda, atau chat kami jika butuh bantuan.",
  },

  floatingWhatsApp: {
    label: "Chat WhatsApp",
    message: "Halo Ragi Pagi, saya mau tanya-tanya dulu soal roti dan pesanan.", // GANTI
  },
};

export type Site = typeof site;
