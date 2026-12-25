import { Star } from "lucide-react";
import { site } from "@/content/site";

/**
 * Badge kepercayaan bergaya kartu resep seduh (pengganti avatar + bintang
 * yang klise): rasio · suhu · waktu, lalu rating Google.
 */
export function BrewBadge() {
  const t = site.hero.trustBadge;
  return (
    <div className="inline-flex flex-col items-stretch overflow-hidden rounded-2xl min-[25rem]:flex-row bg-oat-50 shadow-soft ring-1 ring-roast-800/10">
      <dl className="flex items-stretch divide-x divide-dashed divide-roast-800/15" aria-label={site.ui.brewSpecLabel}>
        {site.hero.brewSpec.map((b) => (
          <div key={b.label} className="flex flex-col justify-center px-3.5 py-2.5 sm:px-4">
            <dt className="order-2 text-[0.625rem] font-semibold tracking-[0.16em] text-oat-500 uppercase">{b.label}</dt>
            <dd className="order-1 font-display text-lg leading-none font-semibold tracking-tight text-roast-900 tabular-nums">{b.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-center gap-2.5 bg-roast-800 px-4 py-2.5 text-sm leading-tight text-oat-50">
        <Star className="size-4 shrink-0 fill-clay-400 text-clay-400" strokeWidth={0} aria-hidden="true" />
        <span>
          <span className="block font-semibold">
            {t.rating}
            <span className="sr-only"> {site.ui.outOfFive}</span>
          </span>
          <span className="block text-xs text-roast-200">{t.label}</span>
        </span>
      </div>
    </div>
  );
}
