import { site } from "@/content/site";

/** Buat link wa.me dengan pesan yang sudah di-encode. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
