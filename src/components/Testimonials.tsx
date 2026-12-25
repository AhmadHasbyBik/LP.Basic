"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { LoafIcon } from "./icons";
import { Reveal, RevealGroup, RevealItem } from "./motion";

/* Desktop: satu ulasan besar di kiri, sisanya bertumpuk di kanan */
const span = ["lg:col-span-5 lg:row-span-3", "lg:col-span-7", "lg:col-span-7", "lg:col-span-7"];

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
    <section id="ulasan" aria-labelledby="ulasan-title" className="section-y relative overflow-hidden bg-cherry-50">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow n={3} label={t.eyebrow} />
            </Reveal>
            <Reveal delay={0.07}>
              <h2 id="ulasan-title" className="mt-6 max-w-[15ch] text-h2">
                {t.title}
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="flex items-end justify-between gap-6 lg:col-span-5 lg:justify-end">
            <div className="flex items-center gap-4">
              <span className="font-display text-[4.5rem] leading-none tracking-[-0.04em] text-cherry-950">
                {site.hero.trustBadge.rating}
              </span>
              <div>
                <span className="flex text-butter-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" strokeWidth={0} />
                  ))}
                </span>
                <p className="mt-1 max-w-[22ch] text-sm leading-snug text-flour-700">{site.hero.trustBadge.label}</p>
              </div>
            </div>

            <div className="flex gap-2 md:hidden">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={index === 0}
                className="grid size-11 place-items-center rounded-full border-2 border-cherry-900/15 text-cherry-900 transition-colors hover:bg-white disabled:opacity-40"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
                <span className="sr-only">Ulasan sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={index >= t.items.length - 1}
                className="grid size-11 place-items-center rounded-full bg-cherry-700 text-flour-50 transition-colors hover:bg-cherry-800 disabled:opacity-40"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
                <span className="sr-only">Ulasan berikutnya</span>
              </button>
            </div>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 md:mt-16">
          <ul
            ref={trackRef}
            tabIndex={0}
            aria-label="Daftar ulasan. Geser ke samping untuk melihat lainnya."
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 pb-6 md:mx-0 md:grid md:scroll-px-0 md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-12"
          >
            {t.items.map((item, i) => {
              const featured = i === 0;
              return (
                <RevealItem as="li" key={item.name} className={`w-[86%] shrink-0 snap-start sm:w-[60%] md:w-auto ${span[i % span.length]}`}>
                  {/* drop-shadow di pembungkus: bayangan tetap tampil walau kartu di-mask */}
                  <div className="h-full drop-shadow-[0_10px_18px_rgb(74_12_26/0.12)] transition-transform duration-300 ease-out hover:-translate-y-1">
                    <figure
                      className={`liner relative flex h-full flex-col overflow-hidden rounded-b-[var(--radius-card)] px-7 pb-7 ${featured ? "bg-butter-300 md:px-9 md:pb-9" : "bg-white"} ${
                        featured ? "" : "lg:flex-row lg:items-center lg:gap-8"
                      }`}
                    >
                      {featured && (
                        <LoafIcon aria-hidden="true" className="pointer-events-none absolute -right-8 -bottom-10 hidden size-56 text-butter-500/70 lg:block" strokeWidth={1} />
                      )}
                      <div className={`relative flex flex-1 flex-col ${featured ? "pt-7 md:pt-9" : "pt-6"}`}>
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                          <span className={`flex ${featured ? "text-cherry-700" : "text-butter-500"}`} role="img" aria-label={`Rating ${item.rating} dari 5`}>
                            {Array.from({ length: 5 }).map((_, k) => (
                              <Star key={k} className={`size-4 ${k < item.rating ? "fill-current" : "opacity-30"}`} strokeWidth={0} aria-hidden="true" />
                            ))}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap ${
                              featured ? "bg-cherry-700 text-flour-50" : "bg-cherry-50 text-cherry-700"
                            }`}
                          >
                            {item.service}
                          </span>
                        </div>
                        <blockquote
                          className={`mt-5 flex-1 ${
                            featured
                              ? "font-display text-[clamp(1.375rem,1.15rem+0.9vw,1.875rem)] leading-snug tracking-[-0.01em] text-cherry-950"
                              : "text-[0.975rem] leading-relaxed text-flour-700"
                          }`}
                        >
                          “{item.quote}”
                        </blockquote>
                        <figcaption className={`mt-6 flex items-center gap-3 ${featured ? "md:mt-10" : ""}`}>
                          <span
                            aria-hidden="true"
                            className={`grid size-11 place-items-center rounded-full font-display text-lg ${
                              featured ? "bg-cherry-700 text-butter-300" : "bg-butter-300 text-cherry-950"
                            }`}
                          >
                            {item.name.replace(/^(Ibu|Bapak|Bpk\.?|Pak)\s+/i, "").charAt(0)}
                          </span>
                          <span className="leading-tight">
                            <span className="block font-bold text-cherry-950">{item.name}</span>
                            <span className={`text-sm ${featured ? "text-cherry-900/70" : "text-flour-600"}`}>{item.city}</span>
                          </span>
                        </figcaption>
                      </div>
                    </figure>
                  </div>
                </RevealItem>
              );
            })}
          </ul>
        </RevealGroup>

        <div className="mt-4 flex justify-center gap-2 md:hidden" aria-hidden="true">
          {t.items.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-cherry-700" : "w-1.5 bg-cherry-700/25"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
