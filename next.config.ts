import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export → `npm run build` menghasilkan folder out/ (HTML/CSS/JS murni)
  // yang bisa di-upload ke hosting cPanel biasa tanpa Node.js.
  output: "export",
  // Bahasa situs (lihat src/content/site.ts). Nilainya harus selalu terisi agar
  // bahasa yang tidak dipilih dibuang dari hasil build.
  env: { NEXT_PUBLIC_SITE_LANG: process.env.NEXT_PUBLIC_SITE_LANG || "id" },
  // Tidak ada server gambar Next.js di cPanel; gambar dioptimasi saat build
  // oleh scripts/optimize-images.mjs (sharp → WebP multi-ukuran).
  images: { unoptimized: true },
  trailingSlash: false,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
