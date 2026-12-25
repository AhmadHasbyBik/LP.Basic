"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Transparan → solid saat discroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tandai menu aktif sesuai section yang sedang terlihat
  useEffect(() => {
    const ids = site.nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Menu mobile: kunci scroll, Esc untuk menutup, fokus tetap di dalam panel
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>("a, button");
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && focusables && focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ease-out ${
        scrolled
          ? "bg-linen-50/85 shadow-[0_1px_0_rgb(12_57_71/0.08),0_8px_24px_-16px_rgb(12_57_71/0.25)] backdrop-blur-md backdrop-saturate-150"
          : "bg-transparent"
      }`}
    >
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-lagoon-800 focus:px-4 focus:py-2 focus:text-linen-50"
      >
        Lewati ke konten
      </a>
      <nav aria-label="Navigasi utama" className="container-x flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
        <a href="#" aria-label={`${site.brand.name}, kembali ke atas`} className="rounded-full">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={active === item.href ? "location" : undefined}
                className="group relative rounded-full px-4 py-2 text-[0.9375rem] font-medium text-linen-700 transition-colors duration-200 hover:text-lagoon-900 aria-[current]:text-lagoon-900"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-aqua-600 transition-transform duration-300 ease-out group-hover:scale-x-100 group-aria-[current]:scale-x-100"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={waLink(site.hero.primaryCtaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-2 rounded-full bg-lagoon-800 py-2.5 pr-2.5 pl-5 text-[0.9375rem] font-semibold text-linen-50 shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-lagoon-700 hover:shadow-lift active:translate-y-0 sm:inline-flex"
          >
            {site.navCta}
            <span className="grid size-7 place-items-center rounded-full bg-aqua-500 text-lagoon-900 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="grid size-11 place-items-center rounded-full border border-lagoon-800/15 bg-linen-50/70 text-lagoon-900 transition-colors hover:bg-linen-100 lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
            <span className="sr-only">Buka menu</span>
          </button>
        </div>
      </nav>
    </header>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              key="overlay"
              className="fixed inset-0 z-40 bg-lagoon-950/40 backdrop-blur-[2px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
              aria-hidden="true"
            />
            <m.div
              key="panel"
              id="menu-mobile"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="on-dark crease-dark fixed inset-y-0 right-0 z-50 flex w-[min(24rem,88vw)] flex-col bg-lagoon-800 px-6 pt-5 pb-8 text-linen-50 shadow-lift lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo tone="light" />
                <button
                  type="button"
                  onClick={close}
                  className="grid size-11 place-items-center rounded-full border border-linen-50/20 transition-colors hover:bg-lagoon-700"
                >
                  <X className="size-5" aria-hidden="true" />
                  <span className="sr-only">Tutup menu</span>
                </button>
              </div>

              <ul className="mt-12 flex flex-col">
                {site.nav.map((item, i) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-linen-50/10"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4 font-display text-[2rem] leading-none tracking-[-0.03em] text-linen-50 transition-colors hover:text-aqua-300"
                    >
                      {item.label}
                      <span className="font-sans text-sm text-lagoon-200 tabular-nums">0{i + 1}</span>
                    </a>
                  </m.li>
                ))}
              </ul>

              <div className="mt-auto space-y-4">
                <a
                  href={waLink(site.hero.primaryCtaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-full bg-aqua-500 px-6 py-4 font-semibold text-lagoon-900 transition-colors hover:bg-aqua-400"
                >
                  <WhatsAppIcon className="size-5" />
                  {site.navCta} via WhatsApp
                </a>
                <p className="text-center text-sm text-lagoon-200">
                  {site.contact.hours[0].days} · {site.contact.hours[0].time}
                </p>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
