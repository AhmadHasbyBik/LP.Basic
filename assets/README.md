# Folder aset klien

Taruh **logo** dan **foto asli** klien di sini (JPG/PNG/WebP, sebaiknya ≥ 1600 px).

- `hero.jpg` → dipakai di Hero jika `site.hero.photo = "hero"` di `src/content/site.id.ts` / `site.en.ts`.
- Semua foto otomatis dikonversi ke WebP beberapa ukuran saat `npm run build`
  (lihat `scripts/optimize-images.mjs`), hasilnya di `public/images/`.
- Selama folder ini kosong, situs memakai komposisi ilustrasi bawaan (tanpa foto stok).
