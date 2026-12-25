import { ArrowDownRight } from "lucide-react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { CareLabel } from "./CareLabel";
import { HeroArt } from "./HeroArt";
import { WhatsAppIcon } from "./icons";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

export function Hero() {
  const h = site.hero;
  return (
    <section id="beranda" aria-labelledby="hero-title" className="crease relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28 lg:pt-40">
      {/* cahaya hangat lembut di belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-72 -left-72 size-[60rem] bg-[radial-gradient(closest-side,rgb(185_236_227/0.6),transparent)]"
      />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p
            className="anim-rise inline-flex items-center gap-2.5 rounded-full border border-lagoon-800/12 bg-linen-50/80 py-1.5 pr-4 pl-2 text-sm font-medium text-lagoon-800"
            style={{ "--i": 0 } as CSSVars}
          >
            <span className="relative grid size-5 place-items-center">
              <span className="absolute size-5 animate-ping rounded-full bg-lagoon-400/40 motion-reduce:hidden" />
              <span className="size-2 rounded-full bg-lagoon-600" />
            </span>
            {h.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="anim-rise mt-6 text-display font-medium"
            style={{ "--i": 1, fontVariationSettings: '"SOFT" 100, "opsz" 144' } as CSSVars}
          >
            {h.headlineLead}{" "}
            <em
              className="relative inline-block font-display-italic font-normal whitespace-nowrap text-lagoon-600 italic"
              style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
            >
              {h.headlineAccent}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.06em] left-0 h-[0.16em] w-[92%] text-aqua-500"
              >
                <path d="M2 11 C 60 3, 120 3, 180 8 S 270 13, 298 5" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </em>{" "}
            {h.headlineTail}
          </h1>

          <p className="anim-rise measure mt-7 text-lead text-linen-700" style={{ "--i": 2 } as CSSVars}>
            {h.subheadline}
          </p>

          <div className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ "--i": 3 } as CSSVars}>
            <a
              href={waLink(h.primaryCtaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-lagoon-800 py-4 pr-6 pl-5 text-[0.9375rem] font-semibold sm:gap-3 sm:pr-7 sm:pl-6 sm:text-base text-linen-50 shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-lagoon-700 hover:shadow-lift focus-visible:-translate-y-0.5 active:translate-y-0 active:shadow-soft"
            >
              <WhatsAppIcon className="size-5 text-aqua-400 transition-transform duration-300 group-hover:scale-110" />
              {h.primaryCta}
            </a>
            <a
              href="#layanan"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-lagoon-800/20 px-6 py-4 text-base font-semibold text-lagoon-900 transition-all duration-300 ease-out hover:border-lagoon-800/40 hover:bg-linen-100 active:bg-linen-200"
            >
              {h.secondaryCta}
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>

          <div className="anim-rise mt-10" style={{ "--i": 4 } as CSSVars}>
            <CareLabel />
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
