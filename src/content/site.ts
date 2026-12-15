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
  | "shirt"
  | "sparkles"
  | "wind"
  | "bed"
  | "baby"
  | "footprints"
  | "truck"
  | "washing"
  | "leaf"
  | "shield"
  | "timer";

export const site = {
  /* -------------------------------------------------------------- IDENTITAS */
  brand: {
    name: "Rumah Bilas", // GANTI: nama usaha
    shortName: "Bilas", // GANTI: dipakai untuk wordmark raksasa di footer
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
  ] as const,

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
  ],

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
    askLabel: "Tanya layanan ini",
    askMessage: (service: string) =>
      `Halo Rumah Bilas, saya mau tanya soal layanan *${service}*. Apakah bisa dijemput hari ini?`, // GANTI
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
    ] as { icon: IconName; title: string; text: string }[],
    quote: {
      text: "Rumah tangga sudah cukup sibuk. Biar urusan cucian jadi satu hal yang tidak perlu Anda pikirkan.", // GANTI
      author: "Dewi Anggraini, pendiri Rumah Bilas", // GANTI
    },
  },

  /* -------------------------------------------------------------- TESTIMONI */
  testimonials: {
    eyebrow: "Kata pelanggan",
    title: "Dipercaya ribuan keluarga di Bekasi.",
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

  floatingWhatsApp: {
    label: "Chat WhatsApp",
    message: "Halo Rumah Bilas, saya mau tanya-tanya dulu soal layanan laundry.", // GANTI
  },
};

export type Site = typeof site;
