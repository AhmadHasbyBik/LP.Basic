import { site } from "@/content/site";

/**
 * Logo: "jendela mesin cuci" dengan gelombang air + wordmark serif.
 * GANTI: jika klien punya logo, taruh SVG-nya di assets/ lalu ganti komponen ini
 * (dan src/app/icon.svg untuk favicon).
 */
export function LogoMark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const ring = tone === "dark" ? "var(--color-pine-800)" : "var(--color-linen-50)";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill={ring} />
      <circle cx="20" cy="20" r="11.5" fill="none" stroke={tone === "dark" ? "var(--color-linen-50)" : "var(--color-pine-800)"} strokeWidth="2" />
      <path
        d="M9.6 21.6c2.2-1.6 4.1-1.6 6.3 0s4.1 1.6 6.3 0 4.1-1.6 6.3 0"
        fill="none"
        stroke="var(--color-marigold-500)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="30.5" cy="9.5" r="2.2" fill="var(--color-marigold-500)" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="size-9 shrink-0" tone={tone} />
      <span
        className={`font-display text-[1.375rem] leading-none font-semibold tracking-[-0.03em] ${
          tone === "dark" ? "text-pine-900" : "text-linen-50"
        }`}
        style={{ fontVariationSettings: '"SOFT" 100, "opsz" 48' }}
      >
        {site.brand.name}
      </span>
    </span>
  );
}
