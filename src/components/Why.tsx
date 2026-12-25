import { site } from "@/content/site";
import { iconMap } from "./icons";
import { Reveal, RevealGroup, RevealItem } from "./motion";
import { SectionHeading } from "./SectionHeading";

export function Why() {
  const w = site.why;
  return (
    <section id={site.ui.ids.why} aria-labelledby="why-title" className="on-dark section-y relative overflow-hidden bg-roast-900 text-oat-100">
      <div aria-hidden="true" className="contours pointer-events-none absolute inset-0 text-roast-700 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-72 -left-48 size-[52rem] bg-[radial-gradient(closest-side,rgb(184_74_48/0.28),transparent)]"
      />

      <div className="container-x relative">
        <SectionHeading id="why-title" n={2} eyebrow={w.eyebrow} title={w.title} intro={w.intro} tone="light" split />

        {/* Alur: kebun → sangrai → seduh → meja */}
        <RevealGroup as="ol" className="relative mt-16 grid gap-12 md:mt-24 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span
            aria-hidden="true"
            className="absolute top-8 right-[12%] left-8 hidden border-t-2 border-dashed border-clay-500/40 lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute top-8 bottom-8 left-8 border-l-2 border-dashed border-clay-500/40 md:hidden"
          />
          {w.items.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <RevealItem as="li" key={item.title} className="group relative pl-24 md:pl-0">
                <span className="absolute top-0 left-0 grid size-16 place-items-center rounded-full bg-roast-800 text-clay-400 ring-8 ring-roast-900 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:bg-clay-500 group-hover:text-roast-900 md:relative">
                  <Icon className="size-7" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold tracking-[0.16em] text-clay-300 uppercase md:mt-8">
                  {site.ui.step} {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-h3 text-oat-50">{item.title}</h3>
                <p className="mt-3 max-w-[36ch] text-roast-200">{item.text}</p>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal as="figure" className="mx-auto mt-24 max-w-4xl text-center md:mt-32">
          <blockquote className="font-serif text-[clamp(1.75rem,1.2rem+2.4vw,3.25rem)] leading-[1.15] tracking-[-0.01em] text-oat-50 italic">
            <span className="text-clay-400">“</span>
            {w.quote.text}
            <span className="text-clay-400">”</span>
          </blockquote>
          <figcaption className="mt-8 inline-flex items-center gap-3 text-sm text-roast-200">
            <span aria-hidden="true" className="h-px w-10 bg-clay-400" />
            {w.quote.author}
            <span aria-hidden="true" className="h-px w-10 bg-clay-400" />
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}
