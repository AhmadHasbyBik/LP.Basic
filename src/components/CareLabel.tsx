import { Star } from "lucide-react";
import { site } from "@/content/site";

/** Simbol perawatan pakaian (seperti di label baju) — ditarik dengan SVG. */
function Symbols() {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <span className="flex items-center gap-2 text-lagoon-800" aria-hidden="true">
      {/* cuci 30° */}
      <svg viewBox="0 0 24 24" className="size-[22px]">
        <path {...p} d="M3 8.5 5 19h14l2-10.5" />
        <path {...p} d="M3 8.5c1.5-1.4 3-1.4 4.5 0s3 1.4 4.5 0 3-1.4 4.5 0 3 1.4 4.5 0" />
        <text x="12" y="16.6" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="currentColor">30</text>
      </svg>
      {/* jangan pemutih */}
      <svg viewBox="0 0 24 24" className="size-[22px]">
        <path {...p} d="M12 4 21 19.5H3Z" />
        <path {...p} d="m7.5 9 9 9M16.5 9l-9 9" />
      </svg>
      {/* pengering suhu rendah */}
      <svg viewBox="0 0 24 24" className="size-[22px]">
        <rect {...p} x="3.5" y="3.5" width="17" height="17" rx="2.5" />
        <circle {...p} cx="12" cy="12" r="5.2" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>
      {/* setrika sedang */}
      <svg viewBox="0 0 24 24" className="size-[22px]">
        <path {...p} d="M3 18h18l-1.6-7.5a1.5 1.5 0 0 0-1.5-1.2H10C6.4 9.3 4 12.6 3 18Z" />
        <circle cx="11" cy="14.4" r="0.95" fill="currentColor" />
        <circle cx="15" cy="14.4" r="0.95" fill="currentColor" />
      </svg>
    </span>
  );
}

/**
 * Badge kepercayaan bergaya label perawatan baju (pengganti avatar + bintang
 * yang klise): simbol perawatan + rating Google, dengan jahitan putus-putus.
 */
export function CareLabel() {
  const t = site.hero.trustBadge;
  return (
    <div className="relative inline-flex items-center gap-4 rounded-2xl bg-linen-50 px-4 py-3 shadow-soft ring-1 ring-lagoon-800/10">
      <span aria-hidden="true" className="pointer-events-none absolute inset-[5px] rounded-[0.8rem] border border-dashed border-lagoon-800/25" />
      <Symbols />
      <span aria-hidden="true" className="h-9 w-px bg-lagoon-800/15" />
      <span className="text-sm leading-tight">
        <span className="flex items-center gap-1.5">
          <Star className="size-4 fill-aqua-600 text-aqua-600" strokeWidth={0} aria-hidden="true" />
          <span className="font-semibold text-lagoon-900">{t.rating}</span>
          <span className="sr-only">{site.ui.outOfFive}</span>
        </span>
        <span className="text-linen-600">{t.label}</span>
      </span>
    </div>
  );
}
