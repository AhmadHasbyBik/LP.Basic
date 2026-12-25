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
      <div aria-hidden="true" className="awning absolute inset-x-0 top-0 h-12 [--w:2.5rem]" />
      <div className="container-x relative mt-12 flex h-20 items-center">
        <a href="/" aria-label={`${site.brand.name}, beranda`}>
          <Logo />
        </a>
      </div>
      <div className="container-x relative flex flex-1 flex-col justify-center pb-24">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(8rem,30vw,22rem)] leading-[0.8] tracking-[-0.04em] text-butter-400 [text-shadow:6px_6px_0_var(--color-cherry-700)]"
        >
          404
        </p>
        <h1 className="mt-6 max-w-[16ch] text-h2">{site.notFound.title}</h1>
        <p className="measure mt-5 text-lead text-flour-700">
          {site.notFound.text}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cherry-800 px-6 py-4 font-semibold text-flour-50 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-cherry-700 hover:shadow-lift"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke beranda
          </a>
          <a
            href={waLink(site.floatingWhatsApp.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cherry-800/20 px-6 py-4 font-semibold text-cherry-900 transition-colors hover:bg-flour-100"
          >
            <WhatsAppIcon className="size-5 text-cherry-600" /> Chat WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
