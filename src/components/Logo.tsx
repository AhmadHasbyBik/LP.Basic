import { site } from "@/content/site";

/**
 * Logo: dua garis lereng gunung + matahari berbentuk biji kopi, dalam lingkaran.
 * GANTI: jika klien punya logo, taruh SVG-nya di assets/ lalu ganti komponen ini
 * (dan src/app/icon.svg untuk favicon).
 */
export function LogoMark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const bg = tone === "dark" ? "var(--color-roast-800)" : "var(--color-oat-50)";
  const line = tone === "dark" ? "var(--color-oat-50)" : "var(--color-roast-800)";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill={bg} />
      <path d="M7.5 27.5 15 18l4.6 5.4L24.4 17 32.5 27.5" fill="none" stroke={line} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 31h18" stroke={line} strokeWidth="2.2" strokeLinecap="round" opacity="0.45" />
      <g transform="rotate(32 27 11.5)">
        <ellipse cx="27" cy="11.5" rx="3" ry="4.1" fill="var(--color-clay-500)" />
        <path d="M27 7.6c-1.2 1.6.9 2.6 0 3.9s-1.1 2.4 0 3.9" fill="none" stroke={bg} strokeWidth="0.9" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="size-9 shrink-0" tone={tone} />
      <span
        className={`font-display text-[1.3125rem] leading-none font-bold tracking-[-0.04em] ${
          tone === "dark" ? "text-roast-900" : "text-oat-50"
        }`}
        style={{ fontVariationSettings: '"opsz" 48' }}
      >
        {site.brand.name}
      </span>
    </span>
  );
}
