#!/usr/bin/env node
/**
 * Membuat ikon dari logo (src/app/icon.svg):
 *  - src/app/apple-icon.png (180px)  → ikon home screen iOS
 *  - public/icon-512.png             → logo untuk JSON-LD / PWA
 *  - public/favicon.ico (32 + 48px)  → favicon klasik untuk browser lama
 * GANTI logo → ubah src/app/icon.svg lalu jalankan `npm run brand`.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const svg = await readFile(path.join(root, "src/app/icon.svg"));
const BG = "#faf6ef";

const square = (size, pad = 0.14) => {
  const inner = Math.round(size * (1 - pad * 2));
  return sharp(svg, { density: 512 })
    .resize(inner, inner)
    .extend({
      top: Math.floor((size - inner) / 2),
      bottom: Math.ceil((size - inner) / 2),
      left: Math.floor((size - inner) / 2),
      right: Math.ceil((size - inner) / 2),
      background: BG,
    })
    .flatten({ background: BG })
    .png();
};

await square(180).toFile(path.join(root, "src/app/apple-icon.png"));
await square(512, 0.1).toFile(path.join(root, "public/icon-512.png"));

// ICO berisi PNG (didukung semua browser modern)
const pngs = await Promise.all(
  [32, 48].map((s) => sharp(svg, { density: 512 }).resize(s, s).png().toBuffer().then((b) => ({ s, b }))),
);
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let offset = 6 + 16 * pngs.length;
const dir = pngs.map(({ s, b }) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(b.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += b.length;
  return e;
});
await writeFile(path.join(root, "public/favicon.ico"), Buffer.concat([header, ...dir, ...pngs.map((p) => p.b)]));
console.log("[brand] apple-icon.png, icon-512.png, favicon.ico dibuat dari src/app/icon.svg");
