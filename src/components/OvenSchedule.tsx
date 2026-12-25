"use client";

import { Flame } from "lucide-react";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.locale.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
/** Menit sejak tengah malam di zona waktu toko (site.locale.timeZone). */
const shopMinutes = () => toMinutes(clock.format(new Date()));
/** "06.30", "15:00", atau "3:00 PM" → menit sejak tengah malam. */
function toMinutes(t: string) {
  const [h, m] = t.split(/[.:]/).map((part) => parseInt(part, 10));
  const hour = /[ap]m/i.test(t) ? (h % 12) + (/pm/i.test(t) ? 12 : 0) : h;
  return hour * 60 + (m || 0);
}
const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
};

/**
 * Papan "jadwal keluar oven". HTML statis tampil tanpa penanda; di browser,
 * jadwal berikutnya (berdasarkan jam di zona waktu toko) otomatis disorot.
 */
export function OvenSchedule() {
  const schedule = site.why.schedule;
  // Jam 12-jam ("11:00 AM") lebarnya beda-beda: samakan agar kolom nama roti rata.
  // Di HP, nama roti pada baris "berikutnya" turun ke bawah agar tidak terjepit penanda.
  const wide = site.locale.lang !== "id";
  const timeCls = wide ? "min-w-[4.9em] whitespace-nowrap" : "";
  const now = useSyncExternalStore(subscribe, shopMinutes, () => -1);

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
          <Flame className="size-4" aria-hidden="true" /> {site.ui.oven.title}
        </p>
        <span className="font-script text-lg font-bold text-cherry-200">{site.ui.oven.note}</span>
      </div>
      <ol className="mt-5 space-y-2">
        {schedule.map((s, i) => {
          const isNext = i === next;
          return (
            <li
              key={s.time}
              className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-500 ${wide ? "max-sm:flex-wrap max-sm:gap-y-2" : ""} ${
                isNext ? "bg-butter-400 text-cherry-950" : "bg-cherry-700/60"
              }`}
            >
              <span className={`font-display text-2xl leading-none tabular-nums ${timeCls} ${isNext ? "" : "text-butter-300"}`}>{s.time}</span>
              <span className={`flex-1 ${wide && isNext ? "max-sm:order-last max-sm:basis-full" : ""} text-[0.9375rem] font-semibold ${isNext ? "" : "text-flour-50"}`}>{s.item}</span>
              {isNext && (
                <span className={`rounded-full bg-cherry-800 px-2.5 py-1 text-[0.6875rem] font-bold tracking-wide whitespace-nowrap text-butter-300 uppercase ${wide ? "max-sm:ml-auto" : ""}`}>
                  {tomorrow ? site.ui.oven.tomorrow : site.ui.oven.next}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
