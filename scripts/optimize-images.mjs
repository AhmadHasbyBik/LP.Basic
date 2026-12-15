#!/usr/bin/env node
/**
 * Optimasi gambar saat build (pengganti next/image di static export).
 *
 *  assets/*.jpg|jpeg|png|webp|avif
 *    → public/images/<nama>-<lebar>.webp   (beberapa ukuran untuk srcset)
 *    → public/images/<nama>-<lebar>.jpg    (1 fallback untuk browser lama)
 *    → src/content/images.generated.json   (manifest untuk <ResponsiveImage>)
 *
 * Nama file berisi hash isi gambar, jadi aman di-cache lama oleh browser.
 * Dijalankan otomatis oleh `npm run build` (prebuild). Bisa juga manual:
 *   npm run images
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "assets");
const OUT = path.join(root, "public", "images");
const MANIFEST = path.join(root, "src", "content", "images.generated.json");

const WIDTHS = [480, 800, 1200, 1600, 2000];
const RASTER = /\.(jpe?g|png|webp|avif)$/i;

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

async function exists(p) {
  try {
    return await stat(p);
  } catch {
    return null;
  }
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const files = (await exists(SRC)) ? (await readdir(SRC)).filter((f) => RASTER.test(f)) : [];
  const manifest = {};
  const keep = new Set();

  for (const file of files) {
    const input = path.join(SRC, file);
    const slug = slugify(file);
    const buf = await readFile(input);
    // Hash isi file di nama output → aman di-cache 1 tahun (immutable)
    const hash = createHash("sha1").update(buf).digest("hex").slice(0, 8);
    const meta = await sharp(buf).rotate().metadata();
    const W = meta.autoOrient?.width ?? meta.width;
    const H = meta.autoOrient?.height ?? meta.height;

    let widths = WIDTHS.filter((w) => w <= W);
    if (!widths.length) widths = [W];
    const sources = [];

    for (const w of widths) {
      const name = `${slug}-${hash}-${w}.webp`;
      const out = path.join(OUT, name);
      keep.add(name);
      if (!(await exists(out))) {
        await sharp(buf).rotate().resize({ width: w }).webp({ quality: 76, effort: 5 }).toFile(out);
      }
      sources.push({ w, src: `/images/${name}` });
    }

    const fbW = widths.includes(1200) ? 1200 : widths[widths.length - 1];
    const fbName = `${slug}-${hash}-${fbW}.jpg`;
    keep.add(fbName);
    const fbOut = path.join(OUT, fbName);
    if (!(await exists(fbOut))) {
      await sharp(buf).rotate().resize({ width: fbW }).jpeg({ quality: 78, mozjpeg: true }).toFile(fbOut);
    }

    const tiny = await sharp(buf).rotate().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();

    manifest[slug] = {
      width: W,
      height: H,
      sources,
      fallback: `/images/${fbName}`,
      placeholder: `data:image/webp;base64,${tiny.toString("base64")}`,
    };
    console.log(`  ✓ ${file} → ${widths.join(", ")}px`);
  }

  // Bersihkan file hasil lama yang sumbernya sudah dihapus
  for (const f of await readdir(OUT)) {
    if (!keep.has(f)) await rm(path.join(OUT, f));
  }

  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(
    files.length
      ? `[images] ${files.length} gambar dioptimasi → public/images/`
      : "[images] assets/ belum berisi foto — memakai komposisi ilustrasi bawaan.",
  );
}

main().catch((e) => {
  console.error("[images] gagal:", e);
  process.exit(1);
});
