import type { Metadata, Viewport } from "next";
import { Caveat, Figtree, Young_Serif } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { site } from "@/content/site";
import "./globals.css";

// next/font mengunduh font saat build & menyajikannya dari domain sendiri
// (tidak ada request ke Google Fonts saat situs dibuka).
const youngSerif = Young_Serif({
  subsets: ["latin"],
  variable: "--font-young",
  weight: "400",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

// Huruf tulisan tangan hanya untuk aksen → tidak di-preload
// agar tidak menunda tampilan pertama.
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["600", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url),
  title: site.seo.title,
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: site.brand.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale.openGraph,
    url: "/",
    siteName: site.brand.name,
    title: site.seo.title,
    description: site.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#fffbf3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.locale.lang} className={`${youngSerif.variable} ${figtree.variable} ${caveat.variable}`}>
      <body className="grain">
        <noscript>
          {/* Tanpa JavaScript: tampilkan semua konten yang biasanya muncul dengan animasi */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
