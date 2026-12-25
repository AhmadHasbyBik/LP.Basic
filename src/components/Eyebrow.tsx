/**
 * Eyebrow bergaya stiker harga bernomor (signature element).
 * Contoh tampilan:  (01) ETALASE ~~
 */
export function Eyebrow({ n, label, tone = "dark" }: { n: number; label: string; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <p className={`inline-flex items-center gap-3 text-[0.75rem] font-bold tracking-[0.18em] uppercase ${light ? "text-flour-50" : "text-cherry-700"}`}>
      <span className="grid size-9 -rotate-6 place-items-center rounded-full bg-butter-400 font-display text-[0.9375rem] tracking-normal text-cherry-950 shadow-soft ring-2 ring-white/70 ring-inset">
        {String(n).padStart(2, "0")}
      </span>
      {label}
      <svg viewBox="0 0 40 8" aria-hidden="true" className={`h-2 w-10 ${light ? "text-butter-400" : "text-berry-500"}`}>
        <path d="M1 4c3-3 5-3 8 0s5 3 8 0 5-3 8 0 5 3 8 0 4-3 6-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </p>
  );
}
