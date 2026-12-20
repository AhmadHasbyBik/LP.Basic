import { ArrowDownRight } from "lucide-react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { BrewBadge } from "./BrewBadge";
import { HeroArt } from "./HeroArt";
import { WhatsAppIcon } from "./icons";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

export function Hero() {
  const h = site.hero;
  return (
    <section id="beranda" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28 lg:pt-40">
      {/* kontur lereng + cahaya hangat di belakang */}
      <div aria-hidden="true" className="contours pointer-events-none absolute inset-0 text-roast-800 opacity-[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-80 -right-40 size-[64rem] bg-[radial-gradient(closest-side,rgb(243_203_187/0.55),transparent)]"
      />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p
            className="anim-rise inline-flex items-center gap-2.5 rounded-full bg-roast-800 py-1.5 pr-4 pl-2 text-sm font-medium text-oat-50"
            style={{ "--i": 0 } as CSSVars}
          >
            <span className="relative grid size-5 place-items-center">
              <span className="absolute size-5 animate-ping rounded-full bg-clay-400/50 motion-reduce:hidden" />
              <span className="size-2 rounded-full bg-clay-400" />
            </span>
            {h.eyebrow}
          </p>

          <h1 id="hero-title" className="anim-rise mt-7 text-display" style={{ "--i": 1 } as CSSVars}>
            {h.headlineLead}{" "}
            <em className="font-serif font-normal tracking-[-0.02em] whitespace-nowrap text-clay-600 italic">{h.headlineAccent}</em>{" "}
            {h.headlineTail}
          </h1>

          <p className="anim-rise measure mt-7 text-lead text-oat-700" style={{ "--i": 2 } as CSSVars}>
            {h.subheadline}
          </p>

          <div className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ "--i": 3 } as CSSVars}>
            <a
              href={waLink(h.primaryCtaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-clay-600 py-4 pr-7 pl-6 text-base font-semibold text-oat-50 shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-clay-700 hover:shadow-lift focus-visible:-translate-y-0.5 active:translate-y-0 active:shadow-soft"
            >
              <WhatsAppIcon className="size-5 transition-transform duration-300 group-hover:scale-110" />
              {h.primaryCta}
            </a>
            <a
              href="#menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-roast-800/20 px-6 py-4 text-base font-semibold text-roast-900 transition-all duration-300 ease-out hover:border-roast-800/40 hover:bg-oat-100 active:bg-oat-200"
            >
              {h.secondaryCta}
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>

          <div className="anim-rise mt-10" style={{ "--i": 4 } as CSSVars}>
            <BrewBadge />
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
