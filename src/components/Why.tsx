import { Quote } from "lucide-react";
import { site } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { iconMap } from "./icons";
import { Reveal, RevealGroup, RevealItem } from "./motion";

export function Why() {
  const w = site.why;
  return (
    <section id="keunggulan" aria-labelledby="keunggulan-title" className="section-y relative overflow-hidden bg-linen-50">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Kolom kiri: judul menempel saat discroll */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow n={2} label={w.eyebrow} />
            </Reveal>
            <Reveal delay={0.07}>
              <h2 id="keunggulan-title" className="mt-6 text-h2 font-medium">
                {w.title}
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="measure mt-6 text-lead text-linen-700">{w.intro}</p>
            </Reveal>

            <Reveal delay={0.2} as="figure" className="relative mt-12 max-w-md">
              <div className="relative rounded-[var(--radius-card)] bg-marigold-100 p-7 pt-9 ring-1 ring-marigold-300/60">
                <span className="absolute -top-5 left-7 grid size-10 place-items-center rounded-full bg-pine-800 text-marigold-400 shadow-soft">
                  <Quote className="size-4 fill-current" strokeWidth={0} aria-hidden="true" />
                </span>
                <blockquote className="font-display text-[1.375rem] leading-snug tracking-[-0.015em] text-pine-900" style={{ fontVariationSettings: '"SOFT" 100, "opsz" 36' }}>
                  “{w.quote.text}”
                </blockquote>
                <figcaption className="mt-5 text-sm font-medium text-linen-700">— {w.quote.author}</figcaption>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Kolom kanan: 4 keunggulan, kolom kedua bergeser turun (asimetris) */}
        <RevealGroup as="ol" className="grid gap-x-10 gap-y-14 sm:grid-cols-2 sm:pb-24 lg:col-span-7 lg:col-start-6 lg:pl-8">
          {w.items.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <RevealItem as="li" key={item.title} className={`relative ${i % 2 === 1 ? "sm:translate-y-24" : ""}`}>
                <div className="group border-t border-pine-800/15 pt-6">
                  <div className="flex items-start justify-between">
                    <span
                      aria-hidden="true"
                      className="text-outline font-display text-[5.5rem] leading-[0.8] font-medium tracking-[-0.05em] text-pine-800/45 transition-colors duration-300 group-hover:text-marigold-600"
                    >
                      0{i + 1}
                    </span>
                    <span className="grid size-12 place-items-center rounded-full bg-pine-800 text-marigold-400 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-6">
                      <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-8 text-h3 font-medium">{item.title}</h3>
                  <p className="mt-3 text-linen-700">{item.text}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
