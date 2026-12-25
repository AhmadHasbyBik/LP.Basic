import { site } from "@/content/site";

/** Nomor kosong = semua tombol, tautan, dan label WhatsApp disembunyikan. */
export const hasWhatsApp = site.contact.whatsapp !== "";

/** Buat link wa.me dengan pesan yang sudah di-encode. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
