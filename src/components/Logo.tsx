import { site } from "@/content/site";

/**
 * Logo: irisan roti hangat (beruap) di dalam lingkaran merah ceri.
 * GANTI: jika klien punya logo, taruh SVG-nya di assets/ lalu ganti komponen ini
 * (dan src/app/icon.svg untuk favicon).
 */
export function LogoMark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const bg = tone === "dark" ? "var(--color-cherry-700)" : "var(--color-flour-50)";
  const ink = tone === "dark" ? "var(--color-cherry-700)" : "var(--color-cherry-900)";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill={bg} />
      <path d="M15.5 10.5c-1-1.2 1-2 0-3.4M20 10.2c-1-1.2 1-2 0-3.4M24.5 10.5c-1-1.2 1-2 0-3.4" fill="none" stroke="var(--color-butter-400)" strokeWidth="1.5" strokeLinecap="round" />
      <g transform="translate(3 5.4) scale(0.85)">
      <path
        d="M11 29V19.2a4.6 4.6 0 0 1-1.8-3.7C9.2 12.4 12 10 15.5 10h7c3.5 0 6.3 2.4 6.3 5.5 0 1.5-.7 2.8-1.8 3.7V29a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 11 29Z"
        fill="var(--color-butter-200)"
        stroke={ink}
        strokeWidth="1.6"
      />
      <path d="M15 21.5c1.6 1 3.2 1 5 0s3.4-1 5 0" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="size-9 shrink-0" tone={tone} />
      <span className={`font-display text-[1.375rem] leading-none tracking-[-0.02em] ${tone === "dark" ? "text-cherry-950" : "text-flour-50"}`}>
        {site.brand.name}
      </span>
    </span>
  );
}
