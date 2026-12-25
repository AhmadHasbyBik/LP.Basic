/**
 * ============================================================================
 *  SEMUA TEKS HALAMAN EDISI BAHASA INGGRIS ADA DI FILE INI.
 *  Ubah isi di sini → jalankan `npm run build:en` → upload ulang folder out/.
 *  (Edisi Indonesia: site.id.ts, dibuat dengan `npm run build`.)
 *
 *  Baris bertanda  // REPLACE:  adalah konten contoh yang WAJIB disesuaikan
 *  dengan data asli klien sebelum situs dipublikasikan.
 * ============================================================================
 */

import type { Site } from "./types";

export const site: Site = {
  /* -------------------------------------------------------------- BAHASA & FORMAT */
  locale: {
    lang: "en",
    openGraph: "en_US",
    number: "en-US",
    country: "US",
    currency: "USD",
    currencySymbol: "$",
    thousands: ",", // pemisah ribuan di teks harga
    timeZone: "America/New_York", // REPLACE: zona waktu usaha
    /** Aturan nomor telepon formulir: "id" = HP Indonesia, "intl" = nomor internasional. */
    phoneRule: "intl",
    formatAddress: (a) => `${a.street}, ${a.locality}, ${a.region}\u00a0${a.postalCode}`,
  },

  /* -------------------------------------------------------------- IDENTITAS */
  brand: {
    name: "Early Crumb", // REPLACE: nama usaha
    shortName: "Early Crumb", // REPLACE: dipakai untuk wordmark raksasa di footer
    wordmarkSize: "min(14.6vw, 13.2rem)", // ukuran huruf wordmark footer; perkecil bila nama lebih panjang
    legalName: "Early Crumb Bakery", // REPLACE
    category: "Bakery & Pastry Shop", // REPLACE: bidang usaha
    tagline: "Warm bread, every morning.", // REPLACE: tagline
    summary:
      "A small bakery in Burlington’s South End. Naturally leavened sourdough, butter croissants, and homestyle cakes, baked every morning without preservatives.", // REPLACE
    city: "Burlington", // REPLACE: kota/area layanan
    foundedYear: 2020, // REPLACE
    /** Tipe usaha untuk Google (schema.org), mis. Bakery, CafeOrCoffeeShop, Restaurant. */
    schemaType: "Bakery", // REPLACE: jika bidang usaha berbeda
    servesCuisine: ["Bread", "Pastries", "Cakes"], // REPLACE: kosongkan jika bukan usaha makanan-minuman
  },

  /* -------------------------------------------------------------- SEO */
  seo: {
    url: "https://earlycrumb.example", // REPLACE: domain final (tanpa garis miring di akhir)
    title: "Early Crumb | Sourdough & Pastry Bakery in Burlington, VT", // REPLACE
    description:
      "Naturally leavened sourdough, butter croissants, milk bread, and birthday cakes, baked every morning in Burlington’s South End. Order ahead online for pickup or delivery.", // REPLACE
    keywords: [
      "bakery Burlington VT",
      "sourdough Burlington",
      "South End bakery",
      "croissants Burlington Vermont",
      "birthday cakes Burlington",
    ], // REPLACE
  },

  /* -------------------------------------------------------------- KONTAK */
  contact: {
    whatsapp: "", // REPLACE: (opsional) nomor WA format internasional tanpa + dan spasi; kosong = WhatsApp disembunyikan
    whatsappDisplay: "", // REPLACE: (opsional) nomor WA untuk ditampilkan
    phone: "+18025550118", // REPLACE: nomor telepon format internasional
    phoneDisplay: "(802) 555-0118", // REPLACE: nomor telepon untuk ditampilkan
    /** Tujuan tombol utama: "whatsapp" atau "form" (formulir). WhatsApp kosong = selalu formulir. */
    primaryAction: "form",
    email: "hello@earlycrumb.example", // REPLACE: email penerima (tampilan saja; penerima formulir diatur di config.php)
    address: {
      street: "218 Marlow Street", // REPLACE
      locality: "Burlington", // REPLACE
      region: "VT", // REPLACE
      postalCode: "05401", // REPLACE
      mapsUrl: "https://maps.google.com/?q=Burlington+VT", // REPLACE: link Google Maps usaha
    },
    hours: [
      { days: "Tuesday – Sunday", time: "6:30 AM – 7:00 PM" }, // REPLACE
      { days: "Monday", time: "Closed" }, // REPLACE
    ],
    /** Format schema.org untuk JSON-LD. Samakan dengan jam di atas. */
    openingHoursSchema: ["Tu-Su 06:30-19:00"], // REPLACE
    serviceArea: ["South End", "Downtown", "Old North End", "New North End", "Hill Section", "Lakeside"], // REPLACE: area antar
  },

  social: [
    { label: "Instagram", handle: "@earlycrumb.example", url: "https://instagram.com/earlycrumb.example", icon: "instagram" }, // REPLACE
    { label: "TikTok", handle: "@earlycrumb.example", url: "https://tiktok.com/@earlycrumb.example", icon: "tiktok" }, // REPLACE
    { label: "Google Maps", handle: "reviews", url: "https://maps.google.com/?q=Burlington+VT", icon: "maps" }, // REPLACE
  ],

  /* -------------------------------------------------------------- NAVBAR */
  nav: [
    { label: "Our Bakes", href: "#bakes" },
    { label: "Oven Times", href: "#oven" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Visit", href: "#contact" },
  ],
  navCta: "Order Bread",

  /* -------------------------------------------------------------- HERO */
  hero: {
    eyebrow: "Bakery & pastry shop · Burlington, VT", // REPLACE
    // Headline maks. 10 kata. Kata di `headlineAccent` ditampilkan dengan huruf tulisan tangan.
    headlineLead: "Warm bread from", // REPLACE
    headlineAccent: "our oven,", // REPLACE
    headlineTail: "every morning in Burlington.", // REPLACE
    subheadline:
      "Our dough rests overnight with a natural starter, then bakes before the sun is up. Stop by while it’s warm, or order ahead and we’ll bring it to your door.", // REPLACE
    primaryCta: "Place an Order",
    primaryCtaMessage: "Hi Early Crumb, I’d like to order: ", // REPLACE
    secondaryCta: "See Our Bakes",
    trustBadge: { rating: "4.9", label: "from 900+ Google reviews" }, // REPLACE
    /** Janji singkat yang tampil di bawah tombol hero. */
    promises: ["No preservatives", "Natural starter", "Baked today"], // REPLACE
    // Nama file foto di folder assets/ (tanpa ekstensi), mis. "hero".
    // Kosongkan ("") untuk memakai komposisi ilustrasi bawaan.
    photo: "", // REPLACE: isi "hero" jika menaruh assets/hero.jpg
    photoAlt: "Sourdough, a baguette, and a croissant on a checkered cloth", // REPLACE
    /** Kartu "keluar oven berikutnya" di ilustrasi hero (dekoratif). */
    ovenCard: { label: "Next out of the oven", time: "9\u00a0AM", item: "Croissants" }, // REPLACE
    sticker: { top: "100%", bottom: "sourdough" }, // stiker bulat di ilustrasi
  },

  /* -------------------------------------------------------------- ANGKA */
  stats: [
    { value: 6, suffix: " years", label: "baking in the South End since 2020" }, // REPLACE
    { value: 48, suffix: " hours", label: "of natural fermentation in every sourdough" }, // REPLACE
    { value: 900, suffix: "+", label: "bakes out of the oven every day" }, // REPLACE
    { value: 4.9, suffix: "/5", label: "average rating on Google", decimals: 1 }, // REPLACE
  ],

  /* -------------------------------------------------------------- ETALASE (LAYANAN) */
  services: {
    eyebrow: "Our bakes",
    title: "Bread we’re proud of, every single day.",
    intro:
      "We bake in small batches, so we do sell out. To be sure of yours, order ahead, then pick it up at the shop or have it delivered.", // REPLACE
    items: [
      {
        name: "Sourdough Country Loaf", // REPLACE
        icon: "bread",
        price: "$11", // REPLACE
        unit: "/loaf",
        description:
          "A crackling crust with a moist, open crumb. Fermented for 48 hours with the natural starter we’ve kept going since 2020.", // REPLACE
        points: ["Natural starter, no added yeast", "Flour, water, salt. That’s it", "Keeps 4 days at room temperature"], // REPLACE
        featured: true,
        badge: "Our favorite", // REPLACE
      },
      {
        name: "Butter Croissant", // REPLACE
        icon: "croissant",
        price: "$4.75", // REPLACE
        unit: "each",
        description: "Made with 27 layers of French butter. It shatters when you bite in, exactly as it should.", // REPLACE
      },
      {
        name: "Japanese Milk Bread", // REPLACE
        icon: "wheat",
        price: "$10", // REPLACE
        unit: "/loaf",
        description: "A Japanese-style white loaf, soft as cotton. Lovely on its own or as thick toast.", // REPLACE
      },
      {
        name: "Cinnamon Roll", // REPLACE
        icon: "cookie",
        price: "$5.50", // REPLACE
        unit: "each",
        description: "A swirl of cinnamon and brown sugar under cream cheese frosting. Best after 10 seconds in the microwave.", // REPLACE
      },
      {
        name: "Birthday Cake", // REPLACE
        icon: "cake",
        price: "$58", // REPLACE
        unit: "/8 inch",
        description: "Soft sponge with fresh cream and seasonal fruit. Please order at least 2 days ahead.", // REPLACE
      },
    ],
    askLabel: "Ask about this",
    askMessage: (item) => `Hi Early Crumb, I have a question about: ${item}. Is it still available today?`, // REPLACE
    areaLabel: "We deliver to:",
    /** Tampilkan simbol mata uang di stiker harga bulat. */
    stickerSymbol: true,
    /** Banner pesanan khusus di bawah etalase. */
    banner: {
      title: "Gift boxes, office trays & event orders", // REPLACE
      text: "From $38 per box, with a gift card if you like. Please order at least 3 days ahead.", // REPLACE
      cta: "Ask about custom orders",
      message: "Hi Early Crumb, I have a question about gift boxes / trays for an event.", // REPLACE
    },
  },

  /* -------------------------------------------------------------- JADWAL OVEN + KEUNGGULAN */
  why: {
    eyebrow: "From our kitchen",
    title: "Come at the right time and the bread is still warm.",
    intro:
      "We bake several times a day, so the shelves always hold something just out of the oven. This is our regular schedule.", // REPLACE
    /** Jadwal keluar oven (jam toko, format "h:mm AM/PM"). Jadwal berikutnya ditandai otomatis. */
    schedule: [
      { time: "6:30 AM", item: "Sourdough & baguettes" },
      { time: "9:00 AM", item: "Croissants & pain au chocolat" },
      { time: "11:00 AM", item: "Milk bread & dinner rolls" },
      { time: "3:00 PM", item: "Cinnamon rolls & sweet buns" },
    ], // REPLACE
    items: [
      {
        icon: "leaf",
        title: "No preservatives or softeners",
        text: "Just flour, water, salt, butter, and time. Our bread does go stale sooner, and that’s how you know it’s real.", // REPLACE
      },
      {
        icon: "timer",
        title: "48 hours of slow rising",
        text: "The long process gives the bread more aroma, makes it easier to digest, and adds a light, fresh tang.", // REPLACE
      },
      {
        icon: "egg",
        title: "Carefully chosen local goods",
        text: "Eggs from a farm in Charlotte, fresh milk from Addison County, and Vermont maple syrup.", // REPLACE
      },
      {
        icon: "heart",
        title: "What’s left gets shared",
        text: "Bread that hasn’t sold by evening goes to a food shelf near the shop. Nothing is thrown away.", // REPLACE
      },
    ],
    quote: {
      text: "Good bread can’t be rushed. We just wait, and let the starter do its work.", // REPLACE
      author: "Laura Winslow, founder & head baker", // REPLACE
    },
  },

  /* -------------------------------------------------------------- TESTIMONI */
  testimonials: {
    eyebrow: "Customer reviews",
    title: "They get up early for warm bread.",
    /** Sapaan yang dilewati saat mengambil inisial nama. */
    honorific: /^(Mr|Mrs|Ms|Dr)\.?\s+/i,
    items: [
      {
        quote:
          "The sourdough is the best in town. Crisp crust, moist inside, and just the right tang. I happily line up at six thirty every Saturday to make sure I get one.", // REPLACE
        name: "Aaron Nugent", // REPLACE
        city: "Hill Section", // REPLACE
        rating: 5,
        service: "Sourdough",
      },
      {
        quote: "The best croissant in Burlington. So many layers, and you can really taste the butter.", // REPLACE
        name: "Maya Carter", // REPLACE
        city: "Old North End", // REPLACE
        rating: 5,
        service: "Croissant",
      },
      {
        quote:
          "I ordered a birthday cake for my son. Not too sweet, light cream, and fresh fruit. Every guest asked me where it came from.", // REPLACE
        name: "Rachel Sorensen", // REPLACE
        city: "Lakeside", // REPLACE
        rating: 5,
        service: "Birthday Cake",
      },
      {
        quote:
          "We buy the milk bread every week for family breakfast. The kids love how soft it is, even without jam.", // REPLACE
        name: "Dan & Willa", // REPLACE
        city: "South End", // REPLACE
        rating: 5,
        service: "Milk Bread",
      },
    ],
  },

  /* -------------------------------------------------------------- FAQ */
  faq: {
    eyebrow: "Common questions",
    title: "What people usually ask.",
    intro: "Can’t find your answer? Send us a message and we’ll usually reply within the hour.", // REPLACE
    items: [
      {
        q: "Can I order ahead so I don’t miss out?", // REPLACE
        a: "Yes, and we recommend it for sourdough and croissants. Send your order by 6:00 PM the day before, then pick it up at the shop or have us deliver it.", // REPLACE
      },
      {
        q: "How long does the bread keep?", // REPLACE
        a: "Sourdough keeps for 4 days at room temperature in a cloth bag. Other breads are best within 2 days, or freeze them for up to 1 month and warm them in the oven before eating.", // REPLACE
      },
      {
        q: "Do your bakes contain allergens?", // REPLACE
        a: "All of our bread contains wheat, and our kitchen also handles milk, eggs, and nuts. The sourdough is made without dairy or eggs. Tell us about any allergy before you order.", // REPLACE
      },
      {
        q: "Can I order a cake with my own design?", // REPLACE
        a: "Yes. Tell us what you have in mind at least 3 days ahead. Prices start at $58 for an 8-inch cake, depending on how detailed the design is.", // REPLACE
      },
    ],
  },

  /* -------------------------------------------------------------- CTA & KONTAK */
  contactSection: {
    eyebrow: "Visit us",
    title: "Stop by while it’s warm, or we’ll deliver.",
    intro:
      "Ordering ahead, planning a birthday cake, or asking about gift boxes? Leave a short note and we’ll call or text you back.", // REPLACE
    formBadge: "Reply within the hour", // REPLACE
    formTitle: "Send a quick message",
    formNote: "All fields are required.",
    form: {
      nameLabel: "Full name",
      namePlaceholder: "e.g. Maya Carter",
      phoneLabel: "Phone number",
      phonePlaceholder: "(802) 555-0118",
      messageLabel: "Message",
      messagePlaceholder: "I’d like to order 2 sourdough loaves and 6 croissants for Saturday, pickup at 8:00 AM…",
      submit: "Send message",
      sending: "Sending…",
      successTitle: "Message sent. Thank you!",
      successText: "We’ll call or text you back as soon as we can, usually well before the end of the day.",
      successCta: "Continue on WhatsApp",
      errorTitle: "Your message was not sent",
      errorFallback: "The connection is having trouble. Please try again, or give us a call.",
      retry: "Try again",
      privacy: "We only use your details to get back to you. No spam, ever.",
    },
  },

  /* -------------------------------------------------------------- FOOTER */
  footer: {
    note: "Baked patiently, made with care.", // REPLACE: (opsional)
  },

  /* -------------------------------------------------------------- 404 */
  notFound: {
    title: "This page hasn’t risen yet.",
    text: "The link you opened doesn’t exist or has moved. Head back to the home page, or send us a message if you need a hand.",
  },

  floatingWhatsApp: {
    label: "Chat on WhatsApp",
    message: "Hi Early Crumb, I have a question about your bread and ordering.", // REPLACE
  },

  /* -------------------------------------------------------------- TEKS ANTARMUKA (jarang perlu diubah) */
  ui: {
    /** id section = tautan jangkar (#...). Samakan dengan `nav` di atas. */
    ids: {
      main: "content",
      hero: "home",
      services: "bakes",
      why: "oven",
      testimonials: "reviews",
      faq: "faq",
      contact: "contact",
      form: "message",
      business: "business",
    },
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    backToTop: "back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileMenu: "Menu",
    mobileCta: "Order Bread",
    statsLabel: "Our numbers",
    oven: {
      title: "Out of the oven",
      note: "Tuesday to Sunday",
      next: "Up next",
      tomorrow: "Next morning",
    },
    outOfFive: "out of 5,",
    ratingLabel: (rating) => `Rated ${rating} out of 5`,
    previousReview: "Previous review",
    nextReview: "Next review",
    reviewList: "Customer reviews. Swipe sideways to see more.",
    askVia: "",
    askDirectly: "Ask us directly",
    address: "Address",
    hours: "Hours",
    email: "Email",
    social: "Social",
    whatsappWith: "with",
    catalogName: "Our bakes",
    footer: {
      navLabel: "Footer menu",
      menu: "Menu",
      contact: "Contact",
      follow: "Follow us",
      rights: "All rights reserved.",
    },
    form: {
      nameShort: "Please enter your name (at least 2 letters).",
      nameLong: "That name is too long (80 characters max).",
      nameInvalid: "Names can only contain letters, numbers, and basic punctuation.",
      phoneInvalid: "That phone number does not look right. Example: +1 802 555 0118.",
      messageShort: "Tell us a little about what you need (at least 10 characters).",
      messageLong: "That message is too long (1,500 characters max).",
      honeypot: "Leave this empty",
      another: "Send another message",
      sendViaWhatsApp: "Send via WhatsApp",
      call: "Call",
      followUp: (brand, v) =>
        `Hi ${brand}, this is *${v.name}* (phone: ${v.phone}).\n` +
        `I just sent a message through your website:\n\n_${v.message}_\n\nThank you!`,
    },
    notFound: {
      metaTitle: "Page not found",
      home: "home",
      back: "Back to home",
      contact: "Contact us",
    },
    ogRating: (rating) => `Rated ${rating} on Google`,
  },
};
