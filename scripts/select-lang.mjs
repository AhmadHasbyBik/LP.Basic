#!/usr/bin/env node
/**
 * Dijalankan otomatis setelah `npm run build` (postbuild): menyisakan satu
 * bahasa untuk formulir PHP di folder out/, sesuai <html lang> hasil build.
 *  - api/lang/<bahasa>.php                → api/lang.php
 *  - api/lang/config.sample.<bahasa>.php  → api/config.sample.php (jika ada)
 */
import { access, readFile, rename, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const api = path.join(out, "api");

const html = await readFile(path.join(out, "index.html"), "utf8");
const lang = html.match(/<html[^>]*\slang="(\w+)"/)?.[1];
if (!lang) throw new Error("[lang] <html lang> tidak ditemukan di out/index.html");

await rename(path.join(api, "lang", `${lang}.php`), path.join(api, "lang.php"));
const sample = path.join(api, "lang", `config.sample.${lang}.php`);
if (await access(sample).then(() => true, () => false)) {
  await rename(sample, path.join(api, "config.sample.php"));
}
await rm(path.join(api, "lang"), { recursive: true });
if (lang !== "id") await rm(path.join(api, "lib/PHPMailer/phpmailer.lang-id.php"), { force: true });

console.log(`[lang] formulir PHP memakai bahasa "${lang}"`);
