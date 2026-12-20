"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { Reveal, RevealGroup, RevealItem } from "./motion";

/* Catatan ditempel sedikit miring, bergantian (hanya di layar lebar) */
const tilt = ["md:-rotate-[1.5deg]", "md:rotate-[1deg] md:translate-y-6", "md:rotate-[0.75deg]", "md:-rotate-[1deg] md:translate-y-6"];
const tape = ["-4deg", "3deg", "-2deg", "5deg"];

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
    <section id="ulasan" aria-labelledby="ulasan-title" className="section-y relative overflow-hidden bg-clay-50">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow n={3} label={t.eyebrow} />
            </Reveal>
            <Reveal delay={0.07}>
              <h2 id="ulasan-title" className="mt-6 max-w-[14ch] text-h2">
                {t.title}
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="flex items-end justify-between gap-6 lg:col-span-5 lg:justify-end">
            <div className="flex items-center gap-4">
              <span className="font-display text-[4.5rem] leading-none font-bold tracking-[-0.06em] text-roast-900">
                {site.hero.trustBadge.rating}
              </span>
              <div>
                <span className="flex text-clay-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" strokeWidth={0} />
                  ))}
                </span>
                <p className="mt-1 max-w-[22ch] text-sm leading-snug text-oat-700">{site.hero.trustBadge.label}</p>
              </div>
            </div>

            <div className="flex gap-2 md:hidden">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={index === 0}
                className="grid size-11 place-items-center rounded-full border border-roast-800/20 text-roast-900 transition-colors hover:bg-oat-50 disabled:opacity-40"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
                <span className="sr-only">Ulasan sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={index >= t.items.length - 1}
                className="grid size-11 place-items-center rounded-full bg-roast-800 text-oat-50 transition-colors hover:bg-roast-700 disabled:opacity-40"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
                <span className="sr-only">Ulasan berikutnya</span>
              </button>
            </div>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 md:mt-20">
          <ul
            ref={trackRef}
            tabIndex={0}
            aria-label="Daftar ulasan. Geser ke samping untuk melihat lainnya."
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 pt-4 pb-4 md:mx-0 md:grid md:scroll-px-0 md:grid-cols-2 md:gap-x-8 md:gap-y-12 md:overflow-visible md:px-0 md:pb-6 lg:grid-cols-4 lg:gap-x-6"
          >
            {t.items.map((item, i) => {
              const featured = i === 0;
              return (
                <RevealItem as="li" key={item.name} className="w-[86%] shrink-0 snap-start sm:w-[60%] md:w-auto">
                  <figure
                    style={{ "--tape-r": tape[i % tape.length] } as React.CSSProperties}
                    className={`tape relative flex h-full flex-col rounded-[1.5rem] p-7 shadow-card transition-all duration-300 ease-out hover:z-10 hover:rotate-0 hover:shadow-lift ${tilt[i % tilt.length]} ${
                      featured ? "on-dark bg-roast-800 text-oat-50" : "bg-oat-50 text-oat-800"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                      <span className="flex text-clay-500" role="img" aria-label={`Rating ${item.rating} dari 5`}>
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} className={`size-4 ${k < item.rating ? "fill-current" : "opacity-30"}`} strokeWidth={0} aria-hidden="true" />
                        ))}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${
                          featured ? "bg-roast-700 text-roast-100" : "bg-clay-100 text-clay-700"
                        }`}
                      >
                        {item.service}
                      </span>
                    </div>

                    <blockquote
                      className={`mt-6 flex-1 ${
                        featured ? "font-serif text-[1.375rem] leading-snug text-oat-50 italic" : "text-[0.975rem] leading-relaxed text-oat-800"
                      }`}
                    >
                      “{item.quote}”
                    </blockquote>

                    <figcaption className={`mt-8 flex items-center gap-3 border-t border-dashed pt-5 ${featured ? "border-oat-50/15" : "border-roast-800/15"}`}>
                      <span
                        aria-hidden="true"
                        className={`grid size-11 place-items-center rounded-full font-display text-base font-bold ${
                          featured ? "bg-clay-500 text-roast-900" : "bg-roast-800 text-oat-50"
                        }`}
                      >
                        {item.name.replace(/^(Ibu|Bapak|Bpk\.?|Pak)\s+/i, "").charAt(0)}
                      </span>
                      <span className="leading-tight">
                        <span className={`block font-semibold ${featured ? "text-oat-50" : "text-roast-900"}`}>{item.name}</span>
                        <span className={`text-sm ${featured ? "text-roast-200" : "text-oat-600"}`}>{item.city}</span>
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
              className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-roast-800" : "w-1.5 bg-roast-800/25"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
