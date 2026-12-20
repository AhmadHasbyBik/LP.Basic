import { ArrowDownRight } from "lucide-react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { HeroArt } from "./HeroArt";
import { TrustRow } from "./TrustRow";
import { WhatsAppIcon } from "./icons";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

export function Hero() {
  const h = site.hero;
  return (
    <section id="beranda" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28 lg:pt-40">
      {/* cahaya mentega hangat di belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-72 -right-56 size-[62rem] bg-[radial-gradient(closest-side,rgb(251_230_166/0.75),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-80 -left-80 size-[50rem] bg-[radial-gradient(closest-side,rgb(227_232_251/0.9),transparent)]"
      />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p
            className="anim-rise inline-flex items-center gap-2.5 rounded-full bg-butter-100 py-1.5 pr-4 pl-2 text-sm font-semibold text-cobalt-900 ring-1 ring-butter-300"
            style={{ "--i": 0 } as CSSVars}
          >
            <span className="relative grid size-5 place-items-center">
              <span className="absolute size-5 animate-ping rounded-full bg-berry-400/40 motion-reduce:hidden" />
              <span className="size-2 rounded-full bg-berry-500" />
            </span>
            {h.eyebrow}
          </p>

          <h1 id="hero-title" className="anim-rise isolate mt-7 text-display" style={{ "--i": 1 } as CSSVars}>
            {h.headlineLead}{" "}
            <em className="relative inline-block font-script text-[1.18em] leading-[0.8] font-bold tracking-normal whitespace-nowrap text-cobalt-700 not-italic">
              {h.headlineAccent}
              <span aria-hidden="true" className="absolute inset-x-[-0.08em] bottom-[0.06em] -z-10 h-[0.36em] -rotate-1 rounded-full bg-butter-300" />
            </em>{" "}
            {h.headlineTail}
          </h1>

          <p className="anim-rise measure mt-7 text-lead text-flour-700" style={{ "--i": 2 } as CSSVars}>
            {h.subheadline}
          </p>

          <div className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ "--i": 3 } as CSSVars}>
            <a
              href={waLink(h.primaryCtaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-cobalt-700 py-4 pr-7 pl-6 text-base font-bold text-flour-50 shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-cobalt-800 hover:shadow-lift focus-visible:-translate-y-0.5 active:translate-y-0 active:shadow-soft"
            >
              <WhatsAppIcon className="size-5 text-butter-400 transition-transform duration-300 group-hover:scale-110" />
              {h.primaryCta}
            </a>
            <a
              href="#etalase"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-cobalt-900/15 px-6 py-[0.875rem] text-base font-bold text-cobalt-900 transition-all duration-300 ease-out hover:border-cobalt-900/30 hover:bg-butter-100 active:bg-butter-200"
            >
              {h.secondaryCta}
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>

          <div className="anim-rise mt-10" style={{ "--i": 4 } as CSSVars}>
            <TrustRow />
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
