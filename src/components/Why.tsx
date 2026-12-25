import { site } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { iconMap } from "./icons";
import { Reveal, RevealGroup, RevealItem } from "./motion";
import { OvenSchedule } from "./OvenSchedule";

export function Why() {
  const w = site.why;
  return (
    <section id={site.ui.ids.why} aria-labelledby="why-title" className="section-y relative overflow-hidden bg-butter-50">
      <div aria-hidden="true" className="pointer-events-none absolute -top-64 -right-64 size-[44rem] rounded-full bg-butter-100" />
      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Kolom kiri: judul + papan jadwal oven, menempel saat discroll */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow n={2} label={w.eyebrow} />
            </Reveal>
            <Reveal delay={0.07}>
              <h2 id="why-title" className="mt-6 text-h2">
                {w.title}
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="measure mt-6 text-lead text-flour-700">{w.intro}</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10">
              <OvenSchedule />
            </Reveal>
          </div>
        </div>

        {/* Kolom kanan: 4 keunggulan + kutipan */}
        <div className="lg:col-span-7 lg:col-start-6 lg:pl-8">
          <RevealGroup as="ol" className="grid gap-5 sm:grid-cols-2">
            {w.items.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <RevealItem as="li" key={item.title} className={i % 2 === 1 ? "sm:translate-y-10" : ""}>
                  <div className="group h-full rounded-[var(--radius-card)] bg-white p-7 shadow-soft ring-1 ring-cherry-900/6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift">
                    <div className="flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-full bg-butter-300 text-crust-900 transition-transform duration-300 ease-out group-hover:-rotate-12">
                        <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span aria-hidden="true" className="font-script text-3xl leading-none font-bold text-cherry-200">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 text-h3">{item.title}</h3>
                    <p className="mt-3 text-flour-700">{item.text}</p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal as="figure" className="relative mt-16 sm:mt-24">
            <span aria-hidden="true" className="absolute -top-10 -left-2 font-display text-[7rem] leading-none text-butter-400">
              “
            </span>
            <blockquote className="relative font-display text-[clamp(1.5rem,1.2rem+1.3vw,2.25rem)] leading-[1.25] tracking-[-0.015em] text-cherry-950">
              {w.quote.text}
            </blockquote>
            <figcaption className="mt-5 font-script text-2xl font-bold text-berry-600">— {w.quote.author}</figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
