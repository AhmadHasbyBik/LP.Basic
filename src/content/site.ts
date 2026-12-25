/**
 * Memilih bahasa situs saat build. TEKS TIDAK DIUBAH DI SINI:
 *  - Bahasa Indonesia → site.id.ts  (`npm run build`)
 *  - Bahasa Inggris   → site.en.ts  (`npm run build:en`)
 *
 * NEXT_PUBLIC_SITE_LANG diganti nilainya saat build, jadi hanya bahasa
 * terpilih yang ikut ke folder out/.
 */
import { site as en } from "./site.en";
import { site as id } from "./site.id";
import type { Site } from "./types";

export type { IconName, Site } from "./types";

export const site: Site = process.env.NEXT_PUBLIC_SITE_LANG === "en" ? en : id;
