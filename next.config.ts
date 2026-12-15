import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export → `npm run build` menghasilkan folder out/ (HTML/CSS/JS murni)
  // yang bisa di-upload ke hosting cPanel biasa tanpa Node.js.
  output: "export",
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
