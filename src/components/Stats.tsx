"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";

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

export function Stats() {
  return (
    <section aria-label="Angka kepercayaan" className="on-dark perforated relative bg-lagoon-800 text-linen-50">
      <div aria-hidden="true" className="crease-dark absolute inset-0 overflow-hidden" />
      <div className="container-x relative">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {site.stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-3 py-10 md:py-14 ${i % 2 === 1 ? "pl-5 md:pl-10" : "pr-5 md:pr-10"} ${
                i > 0 ? "lg:border-l lg:border-linen-50/12 lg:pl-10" : "lg:pl-0"
              } ${i % 2 === 1 ? "border-l border-linen-50/12" : ""} ${i < 2 ? "border-b border-linen-50/12 lg:border-b-0" : ""}`}
            >
              <dt className="order-2 max-w-[18ch] text-sm leading-snug text-lagoon-200 md:text-base">{s.label}</dt>
              <dd className="order-1 flex items-baseline font-display text-[clamp(2.75rem,2rem+3vw,4.75rem)] leading-none font-medium tracking-[-0.04em]">
                <Counter value={s.value} decimals={"decimals" in s ? s.decimals : 0} />
                <span className="ml-1 text-[0.45em] tracking-normal text-aqua-400">{s.suffix.trim()}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
