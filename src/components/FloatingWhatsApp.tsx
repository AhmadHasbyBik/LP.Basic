"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

/** Tombol WhatsApp melayang: muncul halus setelah pengunjung mulai scroll. */
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <m.a
          key="fab"
          href={waLink(site.floatingWhatsApp.message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${site.floatingWhatsApp.label} ${site.ui.whatsappWith} ${site.brand.name}`}
          initial={{ opacity: 0, y: 24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.85 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full bg-cherry-800 p-2 text-flour-50 shadow-lift ring-1 ring-flour-50/10 transition-colors hover:bg-cherry-700 sm:right-6 sm:bottom-6 sm:pr-5"
        >
          <span className="relative grid size-12 place-items-center rounded-full bg-butter-400 text-cherry-900">
            <span className="absolute inset-0 animate-ping rounded-full bg-butter-400/50 [animation-duration:2.4s] [animation-iteration-count:3] motion-reduce:hidden" />
            <WhatsAppIcon className="relative size-6" />
          </span>
          <span className="hidden text-sm font-semibold sm:inline">{site.floatingWhatsApp.label}</span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
