"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Eyebrow } from "./Eyebrow";
import { WhatsAppIcon } from "./icons";
import { Reveal, RevealGroup, RevealItem } from "./motion";

export function Faq() {
  const f = site.faq;
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-oat-50">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow n={4} label={f.eyebrow} />
            </Reveal>
            <Reveal delay={0.07}>
              <h2 id="faq-title" className="mt-6 text-h2">
                {f.title}
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[36ch] text-oat-700">{f.intro}</p>
              <a
                href={waLink(site.floatingWhatsApp.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-roast-800 py-3 pr-5 pl-4 font-semibold text-oat-50 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-roast-700 hover:shadow-lift"
              >
                <WhatsAppIcon className="size-5 text-clay-400" />
                Tanya langsung
              </a>
            </Reveal>
          </div>
        </div>

        <RevealGroup className="space-y-3 lg:col-span-7 lg:col-start-6">
          {f.items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${uid}-q${i}`;
            const panelId = `${uid}-a${i}`;
            return (
              <RevealItem
                key={item.q}
                className={`rounded-[1.5rem] transition-[background-color,box-shadow] duration-300 ${
                  isOpen ? "bg-white shadow-soft ring-1 ring-roast-800/8" : "bg-oat-100 hover:bg-oat-200/70"
                }`}
              >
                <h3 className="font-sans text-inherit">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 rounded-[1.5rem] px-5 py-5 text-left md:px-7 md:py-6"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className={`text-sm font-semibold tabular-nums transition-colors ${isOpen ? "text-clay-600" : "text-oat-400"}`} aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[clamp(1.125rem,1rem+0.45vw,1.375rem)] leading-snug font-semibold tracking-[-0.02em] text-roast-900">
                        {item.q}
                      </span>
                    </span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full transition-all duration-300 ease-out ${
                        isOpen ? "rotate-45 bg-clay-600 text-oat-50" : "bg-oat-50 text-roast-900 group-hover:bg-white"
                      }`}
                    >
                      <Plus className="size-5" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                  inert={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[60ch] px-5 pb-6 pl-14 text-oat-700 md:px-7 md:pb-7 md:pl-[4.25rem]">{item.a}</p>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
