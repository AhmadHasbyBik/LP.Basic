import { ArrowUpRight, Check } from "lucide-react";
import { site } from "@/content/site";
import { ctaProps } from "@/lib/contact";
import { priceAmount } from "@/lib/price";
import { iconMap } from "./icons";
import { Reveal, RevealGroup, RevealItem } from "./motion";
import { SectionHeading } from "./SectionHeading";

type Variant = "feature" | "wide" | "tint" | "outline" | "wide-alt" | "plain";

/* Variasi layout per posisi kartu → bukan grid identik */
const layout: { variant: Variant; cls: string }[] = [
  { variant: "feature", cls: "md:col-span-2 lg:col-span-5 lg:row-span-2" },
  { variant: "wide", cls: "md:col-span-2 lg:col-span-7" },
  { variant: "tint", cls: "lg:col-span-4" },
  { variant: "outline", cls: "lg:col-span-3" },
  { variant: "wide-alt", cls: "md:col-span-2 lg:col-span-7" },
  { variant: "plain", cls: "md:col-span-2 lg:col-span-5" },
];

const skin: Record<Variant, { card: string; icon: string; tag: string; text: string; title: string; btn: string }> = {
  feature: {
    card: "on-dark bg-lagoon-800 text-linen-100",
    icon: "bg-aqua-500 text-lagoon-900",
    tag: "bg-aqua-500 text-lagoon-900",
    text: "text-lagoon-100",
    title: "text-linen-50",
    btn: "bg-linen-50 text-lagoon-900 hover:bg-aqua-300",
  },
  wide: {
    card: "bg-linen-50 ring-1 ring-lagoon-800/8",
    icon: "bg-lagoon-100 text-lagoon-800",
    tag: "bg-lagoon-800 text-linen-50",
    text: "text-linen-700",
    title: "text-lagoon-900",
    btn: "bg-lagoon-800 text-linen-50 hover:bg-lagoon-700",
  },
  tint: {
    card: "bg-aqua-100 ring-1 ring-aqua-300/60",
    icon: "bg-linen-50 text-aqua-700",
    tag: "bg-linen-50 text-lagoon-900",
    text: "text-linen-700",
    title: "text-lagoon-900",
    btn: "bg-lagoon-800 text-linen-50 hover:bg-lagoon-700",
  },
  outline: {
    card: "bg-transparent ring-1 ring-lagoon-800/20",
    icon: "bg-lagoon-800 text-linen-50",
    tag: "bg-aqua-200 text-lagoon-900",
    text: "text-linen-700",
    title: "text-lagoon-900",
    btn: "bg-transparent text-lagoon-900 ring-1 ring-lagoon-800/25 hover:bg-lagoon-800 hover:text-linen-50",
  },
  "wide-alt": {
    card: "bg-lagoon-50 ring-1 ring-lagoon-800/8",
    icon: "bg-linen-50 text-lagoon-800",
    tag: "bg-linen-50 text-lagoon-900",
    text: "text-linen-700",
    title: "text-lagoon-900",
    btn: "bg-lagoon-800 text-linen-50 hover:bg-lagoon-700",
  },
  plain: {
    card: "bg-linen-50 ring-1 ring-lagoon-800/8",
    icon: "bg-aqua-100 text-aqua-700",
    tag: "bg-lagoon-800 text-linen-50",
    text: "text-linen-700",
    title: "text-lagoon-900",
    btn: "bg-lagoon-800 text-linen-50 hover:bg-lagoon-700",
  },
};

function PriceTag({ price, unit, className }: { price: string; unit: string; className: string }) {
  return (
    <p className={`hang-tag inline-flex items-baseline gap-1.5 py-2 pr-4 shadow-tag ${className}`}>
      <span className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase opacity-80">{site.ui.from}</span>
      <span className="font-display text-xl leading-none font-semibold tracking-tight">{price}</span>
      <span className="text-sm opacity-80">{unit}</span>
    </p>
  );
}

function AskButton({ name, className }: { name: string; className: string }) {
  return (
    <a
      {...ctaProps(site.services.askMessage(name))}
      aria-label={`${site.services.askLabel}: ${name}${site.ui.askVia}`}
      className={`group/btn inline-flex items-center gap-2 rounded-full py-2.5 pr-3 pl-5 text-sm font-semibold transition-all duration-300 ease-out active:scale-[0.98] ${className}`}
    >
      {site.services.askLabel}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
    </a>
  );
}

export function Services() {
  const s = site.services;
  return (
    <section id={site.ui.ids.services} aria-labelledby="services-title" className="section-y bg-linen-100">
      <div className="container-x">
        <SectionHeading id="services-title" n={1} eyebrow={s.eyebrow} title={s.title} intro={s.intro} split />

        <RevealGroup as="ul" className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
          {s.items.map((item, i) => {
            const { variant, cls } = layout[i % layout.length];
            const k = skin[variant];
            const Icon = iconMap[item.icon];
            const horizontal = variant === "wide" || variant === "wide-alt";
            const isFeature = variant === "feature";

            return (
              <RevealItem as="li" key={item.name} className={cls}>
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift md:p-8 ${k.card} ${
                    horizontal ? "lg:flex-row lg:items-center lg:gap-8" : ""
                  }`}
                >
                  {isFeature && (
                    <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full border border-linen-50/10">
                      <div className="absolute inset-8 rounded-full border border-linen-50/10" />
                      <div className="absolute inset-16 rounded-full bg-lagoon-700/60" />
                    </div>
                  )}

                  <div className={`relative flex items-start justify-between gap-4 ${horizontal ? "lg:flex-col lg:justify-start" : ""}`}>
                    <span
                      className={`grid shrink-0 place-items-center rounded-2xl transition-transform duration-300 ease-out group-hover:-rotate-6 ${k.icon} ${
                        isFeature ? "size-16" : "size-12"
                      }`}
                    >
                      <Icon className={isFeature ? "size-8" : "size-6"} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    {isFeature ? (
                      <p className="text-right font-display leading-none text-linen-50" style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}>
                        <span className="block font-sans text-[0.6875rem] font-semibold tracking-[0.14em] text-aqua-300 uppercase">
                          {site.ui.from}
                        </span>
                        <span className="mt-2 inline-flex items-start">
                          <span className="mt-[0.35em] mr-1 text-xl text-lagoon-200">{site.locale.currencySymbol}</span>
                          <span className="text-[clamp(3.5rem,2.6rem+3.6vw,6.5rem)] font-medium tracking-[-0.05em]">
                            {priceAmount(item.price)}
                          </span>
                        </span>
                        <span className="block font-sans text-sm text-lagoon-200">{item.unit.replace("/", "per ")}</span>
                      </p>
                    ) : (
                      <span className="font-display text-sm text-linen-500 tabular-nums" aria-hidden="true">
                        0{i + 1}
                      </span>
                    )}
                  </div>

                  <div className={`relative flex flex-1 flex-col ${isFeature ? "mt-10 lg:mt-auto lg:pt-16" : "mt-6"} ${horizontal ? "lg:mt-0" : ""}`}>
                    <h3 className={`text-h3 font-medium ${k.title} ${isFeature ? "text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)]" : ""}`}>
                      {item.name}
                    </h3>
                    <p className={`mt-3 max-w-[48ch] text-[0.975rem] leading-relaxed ${k.text}`}>{item.description}</p>

                    {item.points && (
                      <ul className="mt-6 space-y-2.5">
                        {item.points.map((p) => (
                          <li key={p} className="flex items-center gap-3 text-[0.9375rem] text-linen-100">
                            <span className="grid size-5 place-items-center rounded-full bg-lagoon-600 text-aqua-300">
                              <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                            </span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className={`flex flex-wrap items-center justify-between gap-4 pt-7 ${horizontal ? "lg:hidden" : "mt-auto"}`}>
                      {isFeature ? (
                        item.badge && (
                          <p className="hang-tag inline-flex items-center bg-aqua-500 py-2 pr-4 text-sm font-semibold text-lagoon-900 shadow-tag">
                            {item.badge}
                          </p>
                        )
                      ) : (
                        <PriceTag price={item.price} unit={item.unit} className={k.tag} />
                      )}
                      <AskButton name={item.name} className={k.btn} />
                    </div>
                  </div>

                  {horizontal && (
                    <div className="relative hidden shrink-0 flex-col items-end gap-4 lg:flex">
                      <PriceTag price={item.price} unit={item.unit} className={k.tag} />
                      <AskButton name={item.name} className={k.btn} />
                    </div>
                  )}
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal className="mt-10 flex flex-col items-start gap-2 text-sm text-linen-600 md:flex-row md:items-center md:gap-6">
          <span className="font-semibold text-lagoon-900">{s.areaLabel}</span>
          <span>{site.contact.serviceArea.join(" · ")}</span>
        </Reveal>
      </div>
    </section>
  );
}
