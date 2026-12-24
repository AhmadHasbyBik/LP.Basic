import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon, iconMap } from "./icons";
import { Reveal, RevealGroup, RevealItem } from "./motion";
import { SectionHeading } from "./SectionHeading";

type Item = (typeof site.services.items)[number];

/** Kartu menu andalan: gelap, berkontur, harga besar. */
function Signature({ item }: { item: Item }) {
  const Icon = iconMap[item.icon];
  return (
    <article className="on-dark relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-roast-800 p-7 text-oat-100 shadow-lift md:p-9">
      <div aria-hidden="true" className="contours pointer-events-none absolute inset-0 text-roast-600 opacity-50" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-clay-500/25 blur-3xl" />

      <div className="relative flex items-start justify-between gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-clay-500 text-roast-900">
          <Icon className="size-8" strokeWidth={1.6} aria-hidden="true" />
        </span>
        {item.badge && (
          <span className="rotate-3 rounded-full bg-oat-50 px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-roast-900 uppercase shadow-soft">
            {item.badge}
          </span>
        )}
      </div>

      <div className="relative mt-12 flex flex-1 flex-col">
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-clay-300 uppercase">{site.services.featuredLabel}</p>
        <h3 className="mt-2 text-[clamp(1.875rem,1.4rem+1.6vw,2.75rem)] leading-[1.02] tracking-[-0.035em] text-oat-50">{item.name}</h3>
        <p className="mt-4 max-w-[46ch] text-[0.975rem] leading-relaxed text-roast-100">{item.description}</p>

        {item.points && (
          <ul className="mt-6 space-y-2.5">
            {item.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[0.9375rem] text-oat-100">
                <span className="grid size-5 place-items-center rounded-full bg-clay-500/25 text-clay-300">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-10">
          <p className="font-display leading-none text-oat-50">
            <span className="mr-1 align-top text-lg text-roast-200">Rp</span>
            <span className="text-[clamp(3.25rem,2.6rem+2.8vw,5.25rem)] font-bold tracking-[-0.06em]">{item.price.replace(/^Rp/, "")}</span>
            <span className="ml-1 font-serif text-xl text-roast-200 italic">{item.unit}</span>
          </p>
          <a
            href={waLink(site.services.askMessage(item.name))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.services.askLabel}: ${item.name} (WhatsApp)`}
            className="group/btn inline-flex items-center gap-2.5 rounded-full bg-clay-500 py-3 pr-4 pl-5 font-semibold text-roast-900 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-clay-400 active:translate-y-0"
          >
            <WhatsAppIcon className="size-5" />
            {site.services.askLabel}
          </a>
        </div>
      </div>
    </article>
  );
}

export function Services() {
  const s = site.services;
  const [featured, ...rest] = [...s.items].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  return (
    <section id="menu" aria-labelledby="menu-title" className="section-y bg-oat-50">
      <div className="container-x">
        <SectionHeading id="menu-title" n={1} eyebrow={s.eyebrow} title={s.title} intro={s.intro} split />

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Signature item={featured} />
            </div>
          </Reveal>

          {/* Papan menu: nama ······ harga */}
          <RevealGroup as="ul" className="lg:col-span-7">
            {rest.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <RevealItem as="li" key={item.name} className="border-b border-dashed border-roast-800/20 first:border-t-0">
                  <article className="group relative -mx-3 flex gap-4 rounded-3xl px-3 py-6 transition-colors duration-300 hover:bg-oat-100 sm:gap-6 md:-mx-5 md:px-5 md:py-7">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-clay-100 text-clay-700 transition-transform duration-300 ease-out group-hover:-rotate-8 md:size-14">
                      <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-3">
                        <h3 className="text-h3">
                          <span className="mr-2 align-middle font-sans text-xs font-semibold tracking-normal text-oat-400 tabular-nums" aria-hidden="true">
                            {String(i + 2).padStart(2, "0")}
                          </span>
                          {item.name}
                        </h3>
                        <span aria-hidden="true" className="leader hidden text-roast-800 sm:block" />
                        <p className="hidden shrink-0 font-display text-xl font-bold tracking-[-0.03em] whitespace-nowrap text-roast-900 sm:block">
                          {item.price}
                          <span className="ml-0.5 font-serif text-base font-normal text-oat-500 italic">{item.unit}</span>
                        </p>
                      </div>
                      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                        <p className="max-w-[52ch] text-[0.975rem] leading-relaxed text-oat-700">{item.description}</p>
                        <div className="flex items-center justify-between gap-4 sm:shrink-0">
                          <p className="font-display text-lg font-bold tracking-[-0.03em] text-roast-900 sm:hidden">
                            {item.price}
                            <span className="ml-0.5 font-serif text-base font-normal text-oat-500 italic">{item.unit}</span>
                          </p>
                          <a
                            href={waLink(s.askMessage(item.name))}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${s.askLabel}: ${item.name} (WhatsApp)`}
                            className="group/btn inline-flex items-center gap-1.5 rounded-full py-2 pr-2 pl-4 text-sm font-semibold text-clay-700 ring-1 ring-clay-600/30 transition-all duration-300 hover:bg-clay-600 hover:text-oat-50 hover:ring-clay-600"
                          >
                            {s.askLabel}
                            <span className="grid size-6 place-items-center rounded-full bg-clay-100 text-clay-700 transition-transform duration-300 group-hover/btn:rotate-45">
                              <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>

        <Reveal className="mt-12 flex flex-col items-start gap-2 rounded-2xl bg-oat-100 px-5 py-4 text-sm text-oat-600 md:flex-row md:items-center md:gap-4">
          <span className="flex items-center gap-2 font-semibold text-roast-900">
            <MapPin className="size-4 text-clay-600" aria-hidden="true" /> {s.areaLabel}
          </span>
          <span>{site.contact.serviceArea.join(" · ")}</span>
        </Reveal>
      </div>
    </section>
  );
}
