import { CoffeeBeanIcon } from "./icons";

/**
 * Eyebrow bernomor dengan biji kopi (signature element).
 * Contoh tampilan:  ( ◉ 01 — MENU )
 */
export function Eyebrow({ n, label, tone = "dark" }: { n: number; label: string; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <p
      className={`inline-flex items-center gap-2.5 rounded-full border py-1.5 pr-4 pl-1.5 text-[0.75rem] font-semibold tracking-[0.16em] uppercase ${
        light ? "border-oat-50/15 bg-roast-700/60 text-oat-50" : "border-roast-800/12 bg-oat-50 text-roast-800"
      }`}
    >
      <span className={`grid size-6 place-items-center rounded-full ${light ? "bg-clay-500 text-roast-900" : "bg-roast-800 text-clay-400"}`}>
        <CoffeeBeanIcon className="size-3.5" strokeWidth={2} />
      </span>
      <span className={`tabular-nums tracking-[0.06em] ${light ? "text-clay-300" : "text-clay-600"}`}>{String(n).padStart(2, "0")}</span>
      <span aria-hidden="true" className={`h-px w-4 ${light ? "bg-oat-50/30" : "bg-roast-800/25"}`} />
      {label}
    </p>
  );
}
