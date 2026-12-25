import { Check, Star } from "lucide-react";
import { site } from "@/content/site";

/** Rating Google + janji singkat toko, di bawah tombol hero. */
export function TrustRow() {
  const t = site.hero.trustBadge;
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
      <div className="flex items-center gap-3">
        <span className="font-display text-[2.75rem] leading-none tracking-[-0.03em] text-cherry-950">{t.rating}</span>
        <span className="text-sm leading-tight">
          <span className="flex text-butter-500" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-current" strokeWidth={0} />
            ))}
          </span>
          <span className="sr-only">{site.ui.outOfFive} </span>
          <span className="mt-1 block text-flour-600">{t.label}</span>
        </span>
      </div>
      <span aria-hidden="true" className="hidden h-10 w-px bg-cherry-900/15 sm:block" />
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-cherry-900">
        {site.hero.promises.map((p) => (
          <li key={p} className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded-full bg-cherry-700 text-butter-300">
              <Check className="size-3" strokeWidth={3.2} aria-hidden="true" />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
