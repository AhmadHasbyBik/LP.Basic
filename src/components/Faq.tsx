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
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-linen-50">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow n={4} label={f.eyebrow} />
          </Reveal>
          <Reveal delay={0.07}>
            <h2 id="faq-title" className="mt-6 text-h2 font-medium">
              {f.title}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-[36ch] text-linen-700">{f.intro}</p>
            <a
              href={waLink(site.floatingWhatsApp.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-lagoon-800/20 py-3 pr-5 pl-4 font-semibold text-lagoon-900 transition-all duration-300 hover:border-lagoon-800/40 hover:bg-linen-100"
            >
              <WhatsAppIcon className="size-5 text-lagoon-600" />
              Tanya langsung
            </a>
          </Reveal>
        </div>

        <RevealGroup className="lg:col-span-7 lg:col-start-6">
          {f.items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${uid}-q${i}`;
            const panelId = `${uid}-a${i}`;
            return (
              <RevealItem key={item.q} className="border-b border-lagoon-800/12 first:border-t">
                <h3 className="font-sans text-inherit">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="font-display text-sm text-linen-500 tabular-nums" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span className="font-display text-[clamp(1.1875rem,1.05rem+0.5vw,1.5rem)] leading-snug font-medium tracking-[-0.015em] text-lagoon-900 transition-colors group-hover:text-lagoon-600">
                        {item.q}
                      </span>
                    </span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full transition-all duration-300 ease-out ${
                        isOpen ? "rotate-45 bg-lagoon-800 text-linen-50" : "bg-linen-100 text-lagoon-900 group-hover:bg-linen-200"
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
                    <p className="max-w-[60ch] pb-7 pl-10 text-linen-700 md:pl-11">{item.a}</p>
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
