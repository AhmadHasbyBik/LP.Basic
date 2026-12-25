"use client";

import { Flame } from "lucide-react";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

/** Menit sejak tengah malam di zona WIB (UTC+7). */
const wibMinutes = () => {
  const d = new Date();
  return (d.getUTCHours() * 60 + d.getUTCMinutes() + 7 * 60) % 1440;
};
const toMinutes = (t: string) => {
  const [h, m] = t.split(/[.:]/).map(Number);
  return h * 60 + (m || 0);
};
const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
};

/**
 * Papan "jadwal keluar oven". HTML statis tampil tanpa penanda; di browser,
 * jadwal berikutnya (berdasarkan jam WIB) otomatis disorot.
 */
export function OvenSchedule() {
  const schedule = site.why.schedule;
  const now = useSyncExternalStore(subscribe, wibMinutes, () => -1);

  let next = -1;
  let tomorrow = false;
  if (now >= 0) {
    next = schedule.findIndex((s) => toMinutes(s.time) > now);
    if (next === -1) {
      next = 0;
      tomorrow = true;
    }
  }

  return (
    <div className="on-dark relative overflow-hidden rounded-[var(--radius-card)] bg-cherry-800 p-6 text-flour-50 shadow-lift md:p-8">
      <div aria-hidden="true" className="awning absolute inset-x-0 top-0 h-7 [--awning-a:var(--color-butter-400)] [--awning-b:var(--color-flour-50)] [--w:1.75rem]" />
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-butter-300 uppercase">
          <Flame className="size-4" aria-hidden="true" /> Jadwal keluar oven
        </p>
        <span className="font-script text-lg font-bold text-cherry-200">setiap hari · WIB</span>
      </div>
      <ol className="mt-5 space-y-2">
        {schedule.map((s, i) => {
          const isNext = i === next;
          return (
            <li
              key={s.time}
              className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-500 ${
                isNext ? "bg-butter-400 text-cherry-950" : "bg-cherry-700/60"
              }`}
            >
              <span className={`font-display text-2xl leading-none tabular-nums ${isNext ? "" : "text-butter-300"}`}>{s.time}</span>
              <span className={`flex-1 text-[0.9375rem] font-semibold ${isNext ? "" : "text-flour-50"}`}>{s.item}</span>
              {isNext && (
                <span className="rounded-full bg-cherry-800 px-2.5 py-1 text-[0.6875rem] font-bold tracking-wide whitespace-nowrap text-butter-300 uppercase">
                  {tomorrow ? "Besok pagi" : "Berikutnya"}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
