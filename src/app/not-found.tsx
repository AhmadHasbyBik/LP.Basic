import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `Halaman tidak ditemukan — ${site.brand.name}`,
  robots: { index: false },
};

// Catatan: halaman ini disajikan Apache sebagai 404.html di URL apa pun, jadi
// tautan ke beranda sengaja memakai <a> biasa (muat ulang penuh), bukan <Link>.
/* eslint-disable @next/next/no-html-link-for-pages */
export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden="true" className="contours pointer-events-none absolute inset-0 text-roast-800 opacity-[0.07]" />
      <div className="container-x relative flex h-20 items-center">
        <a href="/" aria-label={`${site.brand.name}, beranda`}>
          <Logo />
        </a>
      </div>
      <div className="container-x relative flex flex-1 flex-col justify-center pb-24">
        <p
          aria-hidden="true"
          className="text-outline font-serif text-[clamp(8rem,30vw,22rem)] leading-[0.8] tracking-[-0.03em] text-clay-600/60 italic"
        >
          404
        </p>
        <h1 className="mt-6 max-w-[16ch] text-h2">{site.notFound.title}</h1>
        <p className="measure mt-5 text-lead text-oat-700">
          {site.notFound.text}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-roast-800 px-6 py-4 font-semibold text-oat-50 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-roast-700 hover:shadow-lift"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke beranda
          </a>
          <a
            href={waLink(site.floatingWhatsApp.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-roast-800/20 px-6 py-4 font-semibold text-roast-900 transition-colors hover:bg-oat-100"
          >
            <WhatsAppIcon className="size-5 text-roast-600" /> Chat WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
