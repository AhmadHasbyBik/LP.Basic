import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { Why } from "@/components/Why";
import { site } from "@/content/site";
import { priceValue } from "@/lib/price";
import { hasWhatsApp } from "@/lib/whatsapp";

/** Rentang harga dari layanan termurah ke termahal (bukan item pertama & terakhir). */
function priceRange() {
  const prices = site.services.items
    .map((item) => ({ label: item.price, value: priceValue(item.price) }))
    .filter((p) => p.value > 0)
    .sort((a, b) => a.value - b.value);
  if (prices.length === 0) return undefined;
  const low = prices[0].label;
  const high = prices[prices.length - 1].label;
  return low === high ? low : `${low} – ${high}`;
}

/** JSON-LD LocalBusiness (tipe diatur di site.brand.schemaType) untuk Google. */
function JsonLd() {
  const k = site.contact;
  const data = {
    "@context": "https://schema.org",
    "@type": site.brand.schemaType,
    "@id": `${site.seo.url}/#${site.ui.ids.business}`,
    name: site.brand.name,
    description: site.seo.description,
    url: site.seo.url,
    image: `${site.seo.url}/opengraph-image`,
    logo: `${site.seo.url}/icon-512.png`,
    telephone: k.phone || `+${k.whatsapp}`,
    email: k.email,
    servesCuisine: site.brand.servesCuisine,
    acceptsReservations: true,
    priceRange: priceRange(),
    foundingDate: String(site.brand.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: k.address.street,
      addressLocality: k.address.locality,
      addressRegion: k.address.region,
      postalCode: k.address.postalCode,
      addressCountry: site.locale.country,
    },
    openingHours: k.openingHoursSchema,
    areaServed: k.serviceArea.map((a) => ({ "@type": "Place", name: `${a}, ${site.brand.city}` })),
    sameAs: site.social.filter((s) => s.icon !== "maps").map((s) => s.url),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: site.ui.catalogName,
      itemListElement: site.services.items.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description },
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: priceValue(s.price),
          priceCurrency: site.locale.currency,
        },
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <Navbar />
      <main id={site.ui.ids.main}>
        <Hero />
        <Stats />
        <Services />
        <Why />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      {hasWhatsApp && <FloatingWhatsApp />}
    </>
  );
}
