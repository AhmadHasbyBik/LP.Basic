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
    timeZone: "America/Los_Angeles", // REPLACE: zona waktu usaha
    /** Aturan nomor telepon formulir: "id" = HP Indonesia, "intl" = nomor internasional. */
    phoneRule: "intl",
    formatAddress: (a) => `${a.street}, ${a.locality}, ${a.region}\u00a0${a.postalCode}`,
  },

  /* -------------------------------------------------------------- IDENTITAS */
  brand: {
    name: "Tidewell Laundry", // REPLACE: nama usaha
    shortName: "Tidewell", // REPLACE: dipakai untuk wordmark raksasa di footer
    wordmarkSize: "min(31.5vw, 28.4rem)", // ukuran huruf wordmark footer; perkecil bila nama lebih panjang
    legalName: "Tidewell Laundry LLC", // REPLACE
    category: "Laundry & Garment Care", // REPLACE: bidang usaha
    tagline: "Laundry done, time back.", // REPLACE: tagline
    summary:
      "Pickup and delivery laundry for Portland households. One machine per customer, baby-safe detergent, and clothes back at your door, neatly folded.", // REPLACE
    city: "Portland", // REPLACE: kota/area layanan
    foundedYear: 2019, // REPLACE
  },

  /* -------------------------------------------------------------- SEO */
  seo: {
    url: "https://tidewell.example", // REPLACE: domain final (tanpa garis miring di akhir)
    title: "Tidewell Laundry | Laundry Pickup & Delivery in Portland, OR", // REPLACE
    description:
      "Wash and fold, pressing, dry cleaning, and baby clothes care with free pickup and delivery in Portland, Oregon. One machine per customer, back in 48 hours. Book online.", // REPLACE
    keywords: [
      "laundry service Portland",
      "laundry pickup and delivery Portland",
      "wash and fold Portland",
      "dry cleaning Portland",
      "baby clothes laundry",
    ], // REPLACE
  },

  /* -------------------------------------------------------------- KONTAK */
  contact: {
    whatsapp: "", // REPLACE: (opsional) nomor WA format internasional tanpa + dan spasi; kosong = WhatsApp disembunyikan
    whatsappDisplay: "", // REPLACE: (opsional) nomor WA untuk ditampilkan
    phone: "+15035550142", // REPLACE: nomor telepon format internasional
    phoneDisplay: "(503) 555-0142", // REPLACE: nomor telepon untuk ditampilkan
    /** Tujuan tombol utama: "whatsapp" atau "form" (formulir). WhatsApp kosong = selalu formulir. */
    primaryAction: "form",
    email: "hello@tidewell.example", // REPLACE: email penerima (tampilan saja; penerima formulir diatur di config.php)
    address: {
      street: "1846 SE Wexley Street", // REPLACE
      locality: "Portland", // REPLACE
      region: "OR", // REPLACE
      postalCode: "97214", // REPLACE
      mapsUrl: "https://maps.google.com/?q=Portland+OR", // REPLACE: link Google Maps usaha
    },
    hours: [
      { days: "Monday – Saturday", time: "7:00 AM – 8:00 PM" }, // REPLACE
      { days: "Sunday", time: "8:00 AM – 5:00 PM" }, // REPLACE
    ],
    /** Format schema.org untuk JSON-LD. Samakan dengan jam di atas. */
    openingHoursSchema: ["Mo-Sa 07:00-20:00", "Su 08:00-17:00"], // REPLACE
    serviceArea: ["Hawthorne", "Sellwood", "Laurelhurst", "Woodstock", "Alberta Arts", "Pearl District"], // REPLACE: area antar-jemput
  },

  social: [
    { label: "Instagram", handle: "@tidewell.example", url: "https://instagram.com/tidewell.example", icon: "instagram" }, // REPLACE
    { label: "TikTok", handle: "@tidewell.example", url: "https://tiktok.com/@tidewell.example", icon: "tiktok" }, // REPLACE
    { label: "Google Maps", handle: "reviews", url: "https://maps.google.com/?q=Portland+OR", icon: "maps" }, // REPLACE
  ],

  /* -------------------------------------------------------------- NAVBAR */
  nav: [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  navCta: "Schedule Pickup",

  /* -------------------------------------------------------------- HERO */
  hero: {
    eyebrow: "Laundry pickup & delivery · Portland", // REPLACE
    // Headline maks. 10 kata. Kata di `headlineAccent` ditampilkan miring berwarna.
    headlineLead: "Weekends are for", // REPLACE
    headlineAccent: "family,", // REPLACE
    headlineTail: "we do the laundry.", // REPLACE
    subheadline:
      "We collect your laundry at the door, wash it apart from everyone else’s with detergent gentle enough for baby skin, then bring it back fresh and neatly folded.", // REPLACE
    primaryCta: "Schedule a Pickup",
    primaryCtaMessage: "Hi Tidewell, I’d like to schedule a laundry pickup. My address is: ", // REPLACE
    secondaryCta: "See Services",
    trustBadge: { rating: "4.9", label: "from 860+ Google reviews" }, // REPLACE
    // Nama file foto di folder assets/ (tanpa ekstensi), mis. "hero".
    // Kosongkan ("") untuk memakai komposisi ilustrasi bawaan.
    photo: "", // REPLACE: isi "hero" jika menaruh assets/hero.jpg
    photoAlt: "A stack of clean, neatly folded clothes", // REPLACE
    tag: {
      code: "No. 2481", // contoh label pesanan di ilustrasi
      title: "Out for delivery",
      note: "Today · 4:00 PM",
    },
    stamp: "Washed separately · Fresh for days · ", // teks stempel bulat berputar
  },

  /* -------------------------------------------------------------- ANGKA */
  stats: [
    { value: 7, suffix: " years", label: "serving Portland families since 2019" }, // REPLACE
    { value: 2300, suffix: "+", label: "households on our regular route" }, // REPLACE
    { value: 48, suffix: " tons", label: "of laundry finished this year" }, // REPLACE
    { value: 4.9, suffix: "/5", label: "average rating on Google", decimals: 1 }, // REPLACE
  ],

  /* -------------------------------------------------------------- LAYANAN */
  services: {
    eyebrow: "Services",
    title: "One place for all your household laundry.",
    intro:
      "Honest prices, no hidden fees. Every service includes free pickup and delivery on orders of 15 lb or more in our area.", // REPLACE
    items: [
      {
        name: "Wash & Fold", // REPLACE
        icon: "washing",
        price: "$2.25", // REPLACE
        unit: "/lb",
        description:
          "Everyday family laundry, washed in a machine reserved for you, dried, then folded by type so it goes straight into the drawer.", // REPLACE
        points: ["One machine per customer", "Choose your scent", "Back in 48 hours"], // REPLACE
        featured: true,
        badge: "Most popular", // REPLACE
      },
      {
        name: "Wash & Press", // REPLACE
        icon: "shirt",
        price: "$4.50", // REPLACE
        unit: "/shirt",
        description:
          "Work shirts and school uniforms, steam pressed, hung, and packed so they don’t crease again on the way home.", // REPLACE
      },
      {
        name: "Baby Clothes Care", // REPLACE
        icon: "baby",
        price: "$2.95", // REPLACE
        unit: "/lb",
        description:
          "Dye-free hypoallergenic detergent, a double rinse, and a machine kept separate from adult clothing.", // REPLACE
      },
      {
        name: "Dry Cleaning", // REPLACE
        icon: "sparkles",
        price: "$9", // REPLACE
        unit: "/item",
        description: "Suits, dresses, gowns, and other delicate fabrics, cleaned without water to protect their color and shape.", // REPLACE
      },
      {
        name: "Comforters & Bedding", // REPLACE
        icon: "bed",
        price: "$32", // REPLACE
        unit: "/set",
        description: "Washed hot to get rid of dust mites. Comes back soft, fully dry, and ready for bed that same night.", // REPLACE
      },
      {
        name: "Shoe & Bag Cleaning", // REPLACE
        icon: "footprints",
        price: "$25", // REPLACE
        unit: "/pair",
        description: "Cleaned by hand, deodorized, and dried slowly. Sneakers, canvas, and leather.", // REPLACE
      },
    ],
    askLabel: "Ask about this",
    askMessage: (service) => `Hi Tidewell, I have a question about ${service}. Could you pick up today?`, // REPLACE
    areaLabel: "Pickup area:",
  },

  /* -------------------------------------------------------------- KEUNGGULAN */
  why: {
    eyebrow: "Why Tidewell",
    title: "We treat your laundry like it came from our own home.",
    intro:
      "We’re not chasing the most pounds per day. We’re after the moment you open the bag and smile.", // REPLACE
    items: [
      {
        icon: "washing",
        title: "One machine, one family",
        text: "Your laundry is never mixed with anyone else’s. Each order has its own label and its own machine from start to finish.", // REPLACE
      },
      {
        icon: "truck",
        title: "Free pickup & delivery",
        text: "On orders of 15 lb or more within 5 miles. Pick a time that suits you and our driver comes to your door.", // REPLACE
      },
      {
        icon: "leaf",
        title: "Gentle on baby skin",
        text: "Hypoallergenic detergent and a light, dermatologist-tested scent. Safe for sensitive skin.", // REPLACE
      },
      {
        icon: "shield",
        title: "Free rewash guarantee",
        text: "Still see a stain? We’ll rewash it free within 3 days. If we damage something, we pay for it.", // REPLACE
      },
    ],
    quote: {
      text: "Running a home is busy enough. Let laundry be the one thing you don’t have to think about.", // REPLACE
      author: "Dana Whitlock, founder of Tidewell Laundry", // REPLACE
    },
  },

  /* -------------------------------------------------------------- TESTIMONI */
  testimonials: {
    eyebrow: "Customer reviews",
    title: "Trusted by thousands of Portland families.",
    /** Sapaan yang dilewati saat mengambil inisial nama. */
    honorific: /^(Mr|Mrs|Ms|Dr)\.?\s+/i,
    items: [
      {
        quote:
          "Since the baby arrived, the laundry never ends. Now I just book a pickup, and two days later it’s back, fresh and folded by outfit. The cloth diapers are fine too, not a single rash.", // REPLACE
        name: "Nadia Brooks", // REPLACE
        city: "Sellwood", // REPLACE
        rating: 5,
        service: "Baby Clothes Care",
      },
      {
        quote:
          "My husband’s work shirts come back looking new. What I like most is that our clothes are never mixed with anyone else’s. Total peace of mind.", // REPLACE
        name: "Rina & Adam Keller", // REPLACE
        city: "Hawthorne", // REPLACE
        rating: 5,
        service: "Wash & Press",
      },
      {
        quote:
          "The driver is always friendly and on time. Even our thick comforter came back fully dry, no musty smell. Customers for almost three years now.", // REPLACE
        name: "Sarah Whitman", // REPLACE
        city: "Laurelhurst", // REPLACE
        rating: 5,
        service: "Comforters & Bedding",
      },
      {
        quote:
          "I spilled coffee on my graduation dress and thought it was ruined. It came back spotless. Thank you, Tidewell!", // REPLACE
        name: "Amy Lester", // REPLACE
        city: "Woodstock", // REPLACE
        rating: 5,
        service: "Dry Cleaning",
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
        q: "What is the minimum order for free pickup and delivery?", // REPLACE
        a: "The minimum is 15 lb or $35 for addresses within 5 miles of our Hawthorne shop. Beyond that, delivery starts at $6.", // REPLACE
      },
      {
        q: "How long does an order take?", // REPLACE
        a: "Regular orders are back within 48 hours. Need it sooner? Our 6-hour express service is an extra $1 per lb for orders received before 12:00 PM.", // REPLACE
      },
      {
        q: "What if something is damaged or lost?", // REPLACE
        a: "We log every order piece by piece at pickup. If anything is damaged or lost through our fault, we reimburse up to 10 times the cleaning price of that item, with a maximum of $250 per item.", // REPLACE
      },
      {
        q: "How can I pay?", // REPLACE
        a: "Cash on delivery, credit or debit card, bank transfer, or mobile wallet. Regular customers can also prepay a balance and earn bonus credit.", // REPLACE
      },
    ],
  },

  /* -------------------------------------------------------------- CTA & KONTAK */
  contactSection: {
    eyebrow: "Get started",
    title: "Set the basket down. We’ll do the rest.",
    intro:
      "Fill in this short form and our team will call or text you during business hours to arrange your pickup.", // REPLACE
    formBadge: "Reply within 1 hour", // REPLACE
    formTitle: "Send a quick message",
    formNote: "All fields are required.",
    form: {
      nameLabel: "Full name",
      namePlaceholder: "e.g. Nadia Brooks",
      phoneLabel: "Phone number",
      phonePlaceholder: "(503) 555-0142",
      messageLabel: "Message",
      messagePlaceholder: "I’d like a pickup tomorrow morning, about 15 lb, from…",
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
    note: "Made neatly, just like our folding.", // REPLACE: (opsional)
  },

  /* -------------------------------------------------------------- 404 */
  notFound: {
    title: "This page got lost in the wash.",
    text: "The link you opened doesn’t exist or has moved. Head back to the home page, or send us a message if you need a hand.",
  },

  floatingWhatsApp: {
    label: "Chat on WhatsApp",
    message: "Hi Tidewell, I have a question about your laundry service.", // REPLACE
  },

  /* -------------------------------------------------------------- TEKS ANTARMUKA (jarang perlu diubah) */
  ui: {
    /** id section = tautan jangkar (#...). Samakan dengan `nav` di atas. */
    ids: {
      main: "content",
      hero: "home",
      services: "services",
      why: "why-us",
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
    mobileCta: "Schedule a Pickup",
    statsLabel: "Our numbers",
    from: "from",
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
    catalogName: "Services",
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
      phoneInvalid: "That phone number does not look right. Example: +1 503 555 0142.",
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
