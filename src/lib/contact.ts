import { site } from "@/content/site";
import { hasWhatsApp, waLink } from "./whatsapp";

/** Tombol utama membuka WhatsApp? Jika tidak, tombol mengarah ke formulir. */
export const ctaIsWhatsApp = hasWhatsApp && site.contact.primaryAction === "whatsapp";

export const telLink = `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;

/**
 * Atribut <a> untuk tombol ajakan. Versi formulir membawa `data-message`,
 * yang dipakai ContactForm untuk mengisi awal kolom pesan.
 */
export function ctaProps(message?: string, base = "") {
  return ctaIsWhatsApp
    ? { href: waLink(message), target: "_blank", rel: "noopener noreferrer" }
    : { href: `${base}#${site.ui.ids.form}`, "data-message": message };
}
