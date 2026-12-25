"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { Reveal, RevealGroup, RevealItem } from "./motion";

/* Variasi ukuran kartu di desktop */
const span = ["lg:col-span-5 lg:row-span-2", "lg:col-span-7", "lg:col-span-4", "lg:col-span-3"];

export function Testimonials() {
  const t = site.testimonials;
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  // Indikator posisi untuk carousel mobile
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + 16;
      setIndex(Math.round(el.scrollLeft / step));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  }, []);

  return (
    <section id="testimoni" aria-labelledby="testimoni-title" className="section-y relative overflow-hidden bg-aqua-50">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow n={3} label={t.eyebrow} />
            </Reveal>
            <Reveal delay={0.07}>
              <h2 id="testimoni-title" className="mt-6 max-w-[14ch] text-h2 font-medium">
                {t.title}
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="flex items-end justify-between gap-6 lg:col-span-5 lg:justify-end">
            <div className="flex items-center gap-4">
              <span className="font-display text-[4.5rem] leading-none font-medium tracking-[-0.05em] text-lagoon-900">
                {site.hero.trustBadge.rating}
              </span>
              <div>
                <span className="flex text-aqua-600" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" strokeWidth={0} />
                  ))}
                </span>
                <p className="mt-1 max-w-[22ch] text-sm leading-snug text-linen-700">{site.hero.trustBadge.label}</p>
              </div>
            </div>

            <div className="flex gap-2 md:hidden">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={index === 0}
                className="grid size-11 place-items-center rounded-full border border-lagoon-800/20 text-lagoon-900 transition-colors hover:bg-linen-50 disabled:opacity-40"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
                <span className="sr-only">Testimoni sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={index >= t.items.length - 1}
                className="grid size-11 place-items-center rounded-full bg-lagoon-800 text-linen-50 transition-colors hover:bg-lagoon-700 disabled:opacity-40"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
                <span className="sr-only">Testimoni berikutnya</span>
              </button>
            </div>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 md:mt-16">
          <ul
            ref={trackRef}
            tabIndex={0}
            aria-label="Daftar testimoni. Geser ke samping untuk melihat lainnya."
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 pb-4 md:scroll-px-0 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-12"
          >
            {t.items.map((item, i) => {
              const featured = i === 0;
              return (
                <RevealItem
                  as="li"
                  key={item.name}
                  className={`w-[86%] shrink-0 snap-start sm:w-[60%] md:w-auto ${span[i % span.length]}`}
                >
                  <figure
                    className={`flex h-full flex-col rounded-[var(--radius-card)] p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift md:p-8 ${
                      featured ? "on-dark relative overflow-hidden bg-lagoon-800 text-linen-50" : "dog-ear bg-linen-50 ring-1 ring-lagoon-800/8 ring-inset"
                    }`}
                  >
                    {featured && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-6 -bottom-24 font-display text-[14rem] leading-none text-lagoon-700 select-none"
                      >
                        ”
                      </span>
                    )}
                    <div className={`relative flex flex-wrap items-center justify-between gap-x-3 gap-y-2 ${featured ? "" : "pr-6"}`}>
                      <span className="flex text-aqua-500" role="img" aria-label={`Rating ${item.rating} dari 5`}>
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} className={`size-4 ${k < item.rating ? "fill-current" : "opacity-30"}`} strokeWidth={0} aria-hidden="true" />
                        ))}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${
                          featured ? "bg-lagoon-700 text-lagoon-100" : "bg-linen-100 text-linen-700"
                        }`}
                      >
                        {item.service}
                      </span>
                    </div>

                    <blockquote
                      className={`relative mt-6 flex-1 ${
                        featured
                          ? "font-display text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] leading-snug tracking-[-0.015em] text-linen-50"
                          : "text-linen-800"
                      }`}
                      style={featured ? { fontVariationSettings: '"SOFT" 100, "opsz" 48' } : undefined}
                    >
                      “{item.quote}”
                    </blockquote>

                    <figcaption className="relative mt-8 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`grid size-11 place-items-center rounded-full font-display text-base font-semibold ${
                          featured ? "bg-aqua-500 text-lagoon-900" : "bg-lagoon-100 text-lagoon-800"
                        }`}
                      >
                        {item.name.replace(/^(Ibu|Bpk\.?|Pak)\s+/i, "").charAt(0)}
                      </span>
                      <span className="leading-tight">
                        <span className={`block font-semibold ${featured ? "text-linen-50" : "text-lagoon-900"}`}>{item.name}</span>
                        <span className={`text-sm ${featured ? "text-lagoon-200" : "text-linen-600"}`}>{item.city}</span>
                      </span>
                    </figcaption>
                  </figure>
                </RevealItem>
              );
            })}
          </ul>
        </RevealGroup>

        <div className="mt-6 flex justify-center gap-2 md:hidden" aria-hidden="true">
          {t.items.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-lagoon-800" : "w-1.5 bg-lagoon-800/25"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
