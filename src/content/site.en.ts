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
    name: "Highmoor Coffee", // REPLACE: nama usaha
    shortName: "Highmoor", // REPLACE: dipakai untuk wordmark raksasa di footer
    wordmarkSize: "min(25.6vw, 23.2rem)", // ukuran huruf wordmark footer; perkecil bila nama lebih panjang
    legalName: "Highmoor Coffee Roasters", // REPLACE
    category: "Coffee Shop & Roastery", // REPLACE: bidang usaha
    tagline: "Honest coffee from the mountains.", // REPLACE: tagline
    summary:
      "A small coffee shop and roastery in West Asheville. We buy beans directly from growers, roast them ourselves every week, and brew slowly with baristas who remember your order.", // REPLACE
    city: "Asheville", // REPLACE: kota/area layanan
    foundedYear: 2018, // REPLACE
    /** Tipe usaha untuk Google (schema.org), mis. CafeOrCoffeeShop, Bakery, Restaurant. */
    schemaType: "CafeOrCoffeeShop", // REPLACE: jika bidang usaha berbeda
    servesCuisine: ["Coffee", "Pastries"], // REPLACE: kosongkan jika bukan usaha makanan-minuman
  },

  /* -------------------------------------------------------------- SEO */
  seo: {
    url: "https://highmoor.example", // REPLACE: domain final (tanpa garis miring di akhir)
    title: "Highmoor Coffee | Coffee Shop & Roastery in Asheville, NC", // REPLACE
    description:
      "Brown sugar lattes, single-origin pour-overs, and fresh-roasted beans from growers in Sumatra, Ethiopia, and Colombia. Visit us in West Asheville or order for delivery.", // REPLACE
    keywords: [
      "coffee shop Asheville",
      "West Asheville coffee",
      "coffee roaster Asheville",
      "fresh roasted coffee beans Asheville",
      "coffee cart catering Asheville",
    ], // REPLACE
  },

  /* -------------------------------------------------------------- KONTAK */
  contact: {
    whatsapp: "", // REPLACE: (opsional) nomor WA format internasional tanpa + dan spasi; kosong = WhatsApp disembunyikan
    whatsappDisplay: "", // REPLACE: (opsional) nomor WA untuk ditampilkan
    phone: "+18285550137", // REPLACE: nomor telepon format internasional
    phoneDisplay: "(828) 555-0137", // REPLACE: nomor telepon untuk ditampilkan
    /** Tujuan tombol utama: "whatsapp" atau "form" (formulir). WhatsApp kosong = selalu formulir. */
    primaryAction: "form",
    email: "hello@highmoor.example", // REPLACE: email penerima (tampilan saja; penerima formulir diatur di config.php)
    address: {
      street: "312 Larkmoor Avenue", // REPLACE
      locality: "Asheville", // REPLACE
      region: "NC", // REPLACE
      postalCode: "28806", // REPLACE
      mapsUrl: "https://maps.google.com/?q=Asheville+NC", // REPLACE: link Google Maps usaha
    },
    hours: [
      { days: "Monday – Friday", time: "7:00 AM – 8:00 PM" }, // REPLACE
      { days: "Saturday & Sunday", time: "8:00 AM – 9:00 PM" }, // REPLACE
    ],
    /** Format schema.org untuk JSON-LD. Samakan dengan jam di atas. */
    openingHoursSchema: ["Mo-Fr 07:00-20:00", "Sa-Su 08:00-21:00"], // REPLACE
    serviceArea: ["West Asheville", "River Arts District", "Downtown", "Montford", "Kenilworth", "Haw Creek"], // REPLACE: area antar
  },

  social: [
    { label: "Instagram", handle: "@highmoor.example", url: "https://instagram.com/highmoor.example", icon: "instagram" }, // REPLACE
    { label: "TikTok", handle: "@highmoor.example", url: "https://tiktok.com/@highmoor.example", icon: "tiktok" }, // REPLACE
    { label: "Google Maps", handle: "reviews", url: "https://maps.google.com/?q=Asheville+NC", icon: "maps" }, // REPLACE
  ],

  /* -------------------------------------------------------------- NAVBAR */
  nav: [
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#story" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Visit", href: "#contact" },
  ],
  navCta: "Order Now",

  /* -------------------------------------------------------------- HERO */
  hero: {
    eyebrow: "Coffee shop & roastery · West Asheville", // REPLACE
    // Headline maks. 10 kata. Kata di `headlineAccent` ditampilkan miring (serif) berwarna.
    headlineLead: "Real coffee from", // REPLACE
    headlineAccent: "the mountains,", // REPLACE
    headlineTail: "brewed slow in Asheville.", // REPLACE
    subheadline:
      "We buy beans directly from growers, roast them ourselves every Monday, then brew them for you. Settle in at the shop, or have your order delivered to home or work.", // REPLACE
    primaryCta: "Place an Order",
    primaryCtaMessage: "Hi Highmoor, I’d like to order: ", // REPLACE
    secondaryCta: "See the Menu",
    trustBadge: { rating: "4.8", label: "from 1,200+ Google reviews" }, // REPLACE
    /** Resep seduh yang tampil di badge hero (dekoratif). */
    brewSpec: [
      { value: "1:15", label: "ratio" },
      { value: "198°F", label: "temp" },
      { value: "3:00", label: "time" },
    ], // REPLACE: (opsional)
    // Nama file foto di folder assets/ (tanpa ekstensi), mis. "hero".
    // Kosongkan ("") untuk memakai komposisi ilustrasi bawaan.
    photo: "", // REPLACE: isi "hero" jika menaruh assets/hero.jpg
    photoAlt: "A latte with latte art on a wooden table", // REPLACE
    /** Kartu profil biji di ilustrasi hero. */
    roastCard: {
      code: "Lot 07 · This week", // REPLACE
      origin: "Sumatra Gayo", // REPLACE
      rows: [
        { k: "Elevation", v: "4,750 ft" },
        { k: "Process", v: "Natural" },
        { k: "Notes", v: "Strawberry · Cocoa" },
      ], // REPLACE
      roastLevel: 2, // 1 (terang) – 5 (gelap)
    },
    seal: "Roasted every Monday · Always fresh · ", // teks segel bergerigi yang berputar
  },

  /* -------------------------------------------------------------- PITA ASAL BIJI */
  marquee: ["Sumatra Gayo", "Yirgacheffe", "Huila", "Bali Kintamani", "Antigua", "Nyeri", "Toraja Sapan"], // REPLACE

  /* -------------------------------------------------------------- ANGKA */
  stats: [
    { value: 8, suffix: " years", label: "brewing in West Asheville since 2018" }, // REPLACE
    { value: 14, suffix: " farms", label: "we buy from directly in 7 regions" }, // REPLACE
    { value: 350, suffix: "+", label: "cups served every day" }, // REPLACE
    { value: 4.8, suffix: "/5", label: "average rating on Google", decimals: 1 }, // REPLACE
  ],

  /* -------------------------------------------------------------- MENU (LAYANAN) */
  services: {
    eyebrow: "Menu",
    title: "A short menu we take seriously.",
    intro:
      "Prices are before sales tax. Everything on the menu can be enjoyed here, taken to go, or delivered around West Asheville.", // REPLACE
    items: [
      {
        name: "Highmoor Latte", // REPLACE
        icon: "cup",
        price: "$5.75", // REPLACE
        unit: "/cup",
        description:
          "A double shot of our house espresso, fresh milk from a nearby dairy, and brown sugar syrup we cook ourselves every morning.", // REPLACE
        points: ["Real brown sugar, no flavorings", "Less sweet or oat milk on request", "Hot or iced"], // REPLACE
        featured: true,
        badge: "Top pick", // REPLACE
      },
      {
        name: "Espresso & Americano", // REPLACE
        icon: "coffee",
        price: "$3.75", // REPLACE
        unit: "/cup",
        description: "Our house blend of Sumatra and Colombia, with notes of chocolate and caramel. Clean up front, sweet at the end.", // REPLACE
      },
      {
        name: "Single-Origin Pour-Over", // REPLACE
        icon: "bean",
        price: "$5.50", // REPLACE
        unit: "/cup",
        description: "V60 or Kalita with this week’s selected beans. Curious how each one tastes? Our baristas are happy to explain.", // REPLACE
      },
      {
        name: "Latte by the Bottle", // REPLACE
        icon: "milk",
        price: "$18", // REPLACE
        unit: "/32 oz",
        description: "For the fridge at home or a meeting at work. Keeps for 3 days chilled. Just pour it over ice.", // REPLACE
      },
      {
        name: "Fresh-Roasted Beans", // REPLACE
        icon: "package",
        price: "$19", // REPLACE
        unit: "/12 oz",
        description: "Roasted every Monday and ground to suit your brewer if you like. The roast date is on every bag.", // REPLACE
      },
      {
        name: "Daily Pastries & Bread", // REPLACE
        icon: "croissant",
        price: "$4.25", // REPLACE
        unit: " each",
        description: "Butter croissants, banana bread, and cinnamon rolls from our own kitchen. Baked every morning.", // REPLACE
      },
      {
        name: "Coffee Cart for Events", // REPLACE
        icon: "truck",
        price: "$750", // REPLACE
        unit: "/event",
        description: "A mobile coffee bar with two baristas and 100 cups. Great for office events, weddings, and parties.", // REPLACE
      },
    ],
    askLabel: "Ask about this",
    featuredLabel: "Signature",
    askMessage: (item) => `Hi Highmoor, I have a question about: ${item}. Can I order it for pickup or delivery today?`, // REPLACE
    areaLabel: "We deliver to:",
  },

  /* -------------------------------------------------------------- CERITA / KEUNGGULAN */
  why: {
    eyebrow: "Our story",
    title: "From farm to cup, with no shortcuts.",
    intro:
      "Every cup passes through four pairs of hands that care equally. We know the growers, we roast the beans, and we brew for you.", // REPLACE
    items: [
      {
        icon: "sprout",
        title: "Bought straight from growers",
        text: "We visit the farms at harvest and pay above market price, so growers can keep looking after quality.", // REPLACE
      },
      {
        icon: "flame",
        title: "Roasted here every Monday",
        text: "We roast in small batches, so the beans in your cup are never more than three weeks old.", // REPLACE
      },
      {
        icon: "award",
        title: "Brewed by certified baristas",
        text: "We dial in the recipe for every bean each morning. Your Monday coffee tastes the same on Saturday.", // REPLACE
      },
      {
        icon: "armchair",
        title: "A room you’ll want to stay in",
        text: "Fast Wi-Fi, an outlet at every table, and a shaded patio for working or a long conversation.", // REPLACE
      },
    ],
    quote: {
      text: "Good coffee is simple: beans that are cared for, growers who are valued, and a barista who listens.", // REPLACE
      author: "Owen Marsh, founder & head roaster", // REPLACE
    },
  },

  /* -------------------------------------------------------------- TESTIMONI */
  testimonials: {
    eyebrow: "Customer reviews",
    title: "Little notes from our tables.",
    /** Sapaan yang dilewati saat mengambil inisial nama. */
    honorific: /^(Mr|Mrs|Ms|Dr)\.?\s+/i,
    items: [
      {
        quote:
          "The latte isn’t too sweet and you can really taste the brown sugar. I’ve stopped by every morning before work for three years, and the baristas know my order by heart.", // REPLACE
        name: "Miles Prescott", // REPLACE
        city: "Montford", // REPLACE
        rating: 5,
        service: "Highmoor Latte",
      },
      {
        quote:
          "My favorite place to work. The Wi-Fi is steady, there are outlets everywhere, and the Sumatra V60 keeps me focused all afternoon.", // REPLACE
        name: "Anita Rowe", // REPLACE
        city: "River Arts District", // REPLACE
        rating: 5,
        service: "Pour-Over",
      },
      {
        quote:
          "We booked the coffee cart for our wedding. The line was long, but the baristas stayed quick and friendly. So many guests asked where the coffee came from.", // REPLACE
        name: "Garrett & Skye", // REPLACE
        city: "Haw Creek", // REPLACE
        rating: 5,
        service: "Coffee Cart",
      },
      {
        quote:
          "The beans are always fresh and the roast date is clearly marked. I pick up a 12 oz bag every two weeks to brew at home.", // REPLACE
        name: "Henry Whitaker", // REPLACE
        city: "Kenilworth", // REPLACE
        rating: 5,
        service: "Fresh-Roasted Beans",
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
        q: "Can I reserve a table for a group?", // REPLACE
        a: "Yes, for groups of 8 to 30 on the patio or in the back room. Send us a message at least one day ahead. There is no room fee.", // REPLACE
      },
      {
        q: "Do you deliver?", // REPLACE
        a: "We do. Our own driver covers West Asheville, Downtown, and nearby areas, with delivery from $4. You can also find us on the major delivery apps.", // REPLACE
      },
      {
        q: "How long does the bottled latte keep?", // REPLACE
        a: "Up to 3 days in the fridge (35 to 41°F) with the cap on. Give it a quick shake before pouring, since the brown sugar can settle.", // REPLACE
      },
      {
        q: "How can I pay?", // REPLACE
        a: "Cash, credit or debit card, mobile wallet, or bank transfer. For the coffee cart and large orders, we ask for a 50% deposit.", // REPLACE
      },
    ],
  },

  /* -------------------------------------------------------------- CTA & KONTAK */
  contactSection: {
    eyebrow: "Visit us",
    title: "Stop by the shop, or we’ll come to you.",
    intro:
      "Bottled lattes for the office, a table for your group, or a question about the coffee cart? Leave a short note and we’ll call or text you back.", // REPLACE
    formBadge: "Reply within 30 min", // REPLACE
    formTitle: "Send a quick message",
    formNote: "All fields are required.",
    form: {
      nameLabel: "Full name",
      namePlaceholder: "e.g. Anita Rowe",
      phoneLabel: "Phone number",
      phonePlaceholder: "(828) 555-0137",
      messageLabel: "Message",
      messagePlaceholder: "I’d like 3 bottles of latte for an office meeting on Friday at 9:00 AM…",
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
    note: "Brewed slowly, made with care.", // REPLACE: (opsional)
  },

  /* -------------------------------------------------------------- 404 */
  notFound: {
    title: "Looks like this page got spilled.",
    text: "The link you opened doesn’t exist or has moved. Head back to the home page, or send us a message if you need a hand.",
  },

  floatingWhatsApp: {
    label: "Chat on WhatsApp",
    message: "Hi Highmoor, I have a question about the menu and ordering.", // REPLACE
  },

  /* -------------------------------------------------------------- TEKS ANTARMUKA (jarang perlu diubah) */
  ui: {
    /** id section = tautan jangkar (#...). Samakan dengan `nav` di atas. */
    ids: {
      main: "content",
      hero: "home",
      services: "menu",
      why: "story",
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
    mobileCta: "Order Now",
    statsLabel: "Our numbers",
    brewSpecLabel: "Today’s brew recipe",
    roast: "Roast",
    beanOrigins: "Where our beans come from",
    step: "Step",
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
    catalogName: "Menu",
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
      phoneInvalid: "That phone number does not look right. Example: +1 828 555 0137.",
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
