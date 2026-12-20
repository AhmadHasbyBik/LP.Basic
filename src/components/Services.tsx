import { ArrowUpRight, Check, Gift, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon, iconMap } from "./icons";
import { Reveal, RevealGroup, RevealItem } from "./motion";
import { SectionHeading } from "./SectionHeading";

/* Warna "nampan" bergantian untuk kartu biasa */
const trays = [
  { tray: "bg-butter-200", icon: "text-crust-700", sticker: "bg-cobalt-700 text-flour-50" },
  { tray: "bg-cobalt-100", icon: "text-cobalt-700", sticker: "bg-butter-400 text-cobalt-950" },
  { tray: "bg-berry-100", icon: "text-berry-600", sticker: "bg-cobalt-700 text-flour-50" },
  { tray: "bg-flour-200", icon: "text-crust-700", sticker: "bg-berry-500 text-flour-50" },
];

function PriceSticker({ price, unit, className }: { price: string; unit: string; className: string }) {
  return (
    <p className={`grid size-[5.25rem] rotate-[8deg] place-items-center rounded-full text-center leading-none shadow-card ${className}`}>
      <span>
        <span className="block font-display text-[1.0625rem] tracking-[-0.02em]">{price.replace(/^Rp/, "")}</span>
        <span className="mt-1 block font-script text-base font-bold opacity-90">{unit}</span>
      </span>
    </p>
  );
}

export function Services() {
  const s = site.services;
  const items = [...s.items].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  return (
    <section id="etalase" aria-labelledby="etalase-title" className="section-y bg-flour-50">
      <div className="container-x">
        <SectionHeading id="etalase-title" n={1} eyebrow={s.eyebrow} title={s.title} intro={s.intro} split />

        <RevealGroup as="ul" className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = iconMap[item.icon];

            if (item.featured) {
              return (
                <RevealItem as="li" key={item.name} className="md:col-span-2 lg:row-span-1">
                  <article className="on-dark group relative grid h-full overflow-hidden rounded-[var(--radius-card)] bg-cobalt-700 text-flour-50 shadow-lift md:grid-cols-[1fr_1.1fr]">
                    {/* nampan gingham + ikon besar */}
                    <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-flour-50 md:min-h-full">
                      <div aria-hidden="true" className="gingham absolute inset-0 text-cobalt-600 [--check:1.5rem]" />
                      <span className="relative grid size-36 place-items-center rounded-full bg-butter-300 text-crust-900 shadow-lift ring-8 ring-flour-50 transition-transform duration-500 ease-out group-hover:rotate-[-8deg] md:size-44">
                        <Icon className="size-20 md:size-24" strokeWidth={1.1} aria-hidden="true" />
                      </span>
                      {item.badge && (
                        <span className="absolute top-5 left-5 -rotate-3 rounded-full bg-berry-500 px-3.5 py-1.5 font-script text-lg leading-none font-bold text-flour-50 shadow-soft">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="relative flex flex-col p-7 md:p-9">
                      <h3 className="text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)] leading-[1.05] text-flour-50">{item.name}</h3>
                      <p className="mt-4 max-w-[46ch] text-[0.975rem] leading-relaxed text-cobalt-100">{item.description}</p>
                      {item.points && (
                        <ul className="mt-6 space-y-2.5">
                          {item.points.map((p) => (
                            <li key={p} className="flex items-center gap-3 text-[0.9375rem] text-flour-50">
                              <span className="grid size-5 place-items-center rounded-full bg-butter-400 text-cobalt-950">
                                <Check className="size-3" strokeWidth={3.2} aria-hidden="true" />
                              </span>
                              {p}
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-9">
                        <p className="font-display leading-none text-flour-50">
                          <span className="mr-1 align-top text-lg text-cobalt-200">Rp</span>
                          <span className="text-[clamp(2.75rem,2.2rem+2.2vw,4.25rem)] tracking-[-0.04em]">{item.price.replace(/^Rp/, "")}</span>
                          <span className="ml-1 font-script text-2xl font-bold text-butter-300">{item.unit}</span>
                        </p>
                        <a
                          href={waLink(s.askMessage(item.name))}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${s.askLabel} ${item.name} lewat WhatsApp`}
                          className="inline-flex items-center gap-2.5 rounded-full bg-butter-400 py-3 pr-5 pl-4 font-bold text-cobalt-950 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-butter-300 active:translate-y-0"
                        >
                          <WhatsAppIcon className="size-5" />
                          {s.askLabel} sekarang
                        </a>
                      </div>
                    </div>
                  </article>
                </RevealItem>
              );
            }

            const t = trays[(i - 1) % trays.length];
            return (
              <RevealItem as="li" key={item.name}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-soft ring-1 ring-cobalt-900/6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift">
                  <div className={`relative flex h-40 items-center justify-center ${t.tray}`}>
                    <Icon className={`size-16 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6 ${t.icon}`} strokeWidth={1.2} aria-hidden="true" />
                    <div className="absolute -bottom-9 right-5">
                      <PriceSticker price={item.price} unit={item.unit} className={t.sticker} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6 pt-7 md:p-7">
                    <h3 className="max-w-[calc(100%-5rem)] text-h3">{item.name}</h3>
                    <p className="mt-3 text-[0.975rem] leading-relaxed text-flour-700">{item.description}</p>
                    <a
                      href={waLink(s.askMessage(item.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.askLabel} ${item.name} lewat WhatsApp`}
                      className="group/btn mt-6 inline-flex items-center gap-1.5 self-start rounded-full py-2 pr-2 pl-4 text-sm font-bold text-cobalt-700 ring-2 ring-cobalt-700/15 transition-all duration-300 hover:bg-cobalt-700 hover:text-flour-50 hover:ring-cobalt-700"
                    >
                      {s.askLabel}
                      <span className="grid size-6 place-items-center rounded-full bg-butter-300 text-cobalt-950 transition-transform duration-300 group-hover/btn:rotate-45">
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Banner pesanan khusus */}
        <Reveal className="mt-5">
          <div className="relative flex flex-col gap-6 overflow-hidden rounded-[var(--radius-card)] bg-butter-400 p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div aria-hidden="true" className="gingham pointer-events-none absolute inset-y-0 right-0 w-1/3 text-butter-500 opacity-70 [--check:1.25rem] [mask-image:linear-gradient(90deg,transparent,#000)]" />
            <div className="relative flex items-start gap-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-cobalt-700 text-butter-300 shadow-soft">
                <Gift className="size-7" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-h3">{s.banner.title}</h3>
                <p className="mt-2 max-w-[56ch] text-cobalt-950/80">{s.banner.text}</p>
              </div>
            </div>
            <a
              href={waLink(s.banner.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-cobalt-700 px-6 py-3.5 font-bold text-flour-50 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-cobalt-800 hover:shadow-lift md:self-auto"
            >
              <WhatsAppIcon className="size-5 text-butter-400" />
              {s.banner.cta}
            </a>
          </div>
        </Reveal>

        <Reveal className="mt-8 flex flex-col items-start gap-2 text-sm text-flour-600 md:flex-row md:items-center md:gap-4">
          <span className="flex items-center gap-2 font-bold text-cobalt-900">
            <MapPin className="size-4 text-berry-500" aria-hidden="true" /> {s.areaLabel}
          </span>
          <span>{site.contact.serviceArea.join(" · ")}</span>
        </Reveal>
      </div>
    </section>
  );
}
