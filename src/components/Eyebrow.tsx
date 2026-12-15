/**
 * Eyebrow bergaya label cucian bernomor (signature element).
 * Contoh tampilan:  ( o  № 01  LAYANAN )
 */
export function Eyebrow({ n, label, tone = "dark" }: { n: number; label: string; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <p
      className={`hang-tag inline-flex items-center gap-2.5 py-1.5 pr-4 text-[0.75rem] font-semibold tracking-[0.14em] uppercase ${
        light ? "bg-pine-700 text-linen-50" : "bg-linen-50 text-pine-800 shadow-tag"
      }`}
    >
      <span className={`font-display text-[0.8125rem] tracking-normal normal-case ${light ? "text-marigold-300" : "text-marigold-700"}`}>
        № {String(n).padStart(2, "0")}
      </span>
      <span aria-hidden="true" className={`h-3 w-px ${light ? "bg-linen-50/30" : "bg-pine-800/20"}`} />
      {label}
    </p>
  );
}
