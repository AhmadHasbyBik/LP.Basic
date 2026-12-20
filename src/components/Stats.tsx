"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { CoffeeBeanIcon } from "./icons";

const fmt = (n: number, decimals = 0) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const armed = useRef(false);

  // HTML statis berisi angka akhir (baik untuk SEO & tanpa JS). Di browser,
  // angka di-reset ke 0 lalu dihitung naik saat terlihat. Teks diubah langsung
  // lewat ref agar tidak memicu render ulang React di setiap frame.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || armed.current) return;
    armed.current = true;
    if (!inView) el.textContent = fmt(0, decimals);
  }, [reduce, inView, decimals]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const v = value * (1 - Math.pow(1 - p, 4));
      el.textContent = fmt(decimals ? v : Math.round(v), decimals);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {fmt(value, decimals)}
    </span>
  );
}

/** Pita berjalan berisi daerah asal biji (signature). Konten digandakan agar loop mulus. */
function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {site.marquee.map((m) => (
        <li key={m} className="flex items-center">
          <span className="px-6 font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.5rem)] leading-none font-semibold tracking-[-0.03em] md:px-9">
            {m}
          </span>
          <CoffeeBeanIcon className="size-5 shrink-0 text-clay-400 md:size-6" strokeWidth={1.8} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="on-dark relative z-10 -mx-4 -rotate-[1.25deg] bg-roast-800 py-5 text-oat-50 shadow-lift md:py-6">
      <p className="sr-only">Asal biji kopi kami: {site.marquee.join(", ")}.</p>
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section aria-label="Angka kepercayaan" className="relative overflow-hidden bg-oat-100 pt-8 pb-4 md:pt-10">
      <Marquee />
      <div className="container-x relative">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {site.stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-3 py-10 md:py-16 ${i % 2 === 1 ? "pl-5 md:pl-10" : "pr-5 md:pr-10"} ${
                i > 0 ? "lg:border-l lg:border-dashed lg:border-roast-800/20 lg:pl-10" : "lg:pl-0"
              } ${i % 2 === 1 ? "border-l border-dashed border-roast-800/20" : ""} ${i < 2 ? "border-b border-dashed border-roast-800/20 lg:border-b-0" : ""}`}
            >
              <dt className="order-2 max-w-[18ch] text-sm leading-snug text-oat-600 md:text-base">{s.label}</dt>
              <dd className="order-1 flex items-baseline font-display text-[clamp(2.75rem,2rem+3vw,4.75rem)] leading-none font-bold tracking-[-0.05em] text-roast-900">
                <Counter value={s.value} decimals={"decimals" in s ? s.decimals : 0} />
                <span className="ml-1.5 font-serif text-[0.5em] font-normal tracking-normal text-clay-600 italic">{s.suffix.trim()}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
