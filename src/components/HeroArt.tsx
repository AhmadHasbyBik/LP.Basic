import { Check } from "lucide-react";
import { site } from "@/content/site";
import { ResponsiveImage, hasImage } from "./ResponsiveImage";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

/** Lapisan kain terlipat: badan + lipatan depan + jahitan. */
function Fold({
  i,
  x,
  y,
  w,
  h,
  body,
  band,
  stitch,
  r = 0,
  children,
}: {
  i: number;
  x: number;
  y: number;
  w: number;
  h: number;
  body: string;
  band: string;
  stitch: string;
  r?: number;
  children?: React.ReactNode;
}) {
  const bandH = Math.round(h * 0.3);
  const id = `fold-${i}`;
  return (
    <g className="anim-drop" style={{ "--i": i, "--r": `${r}deg`, transformBox: "fill-box", transformOrigin: "center" } as CSSVars}>
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} rx={14} />
      </clipPath>
      <g filter="url(#soft)">
        <rect x={x} y={y} width={w} height={h} rx={14} fill={body} />
      </g>
      <g clipPath={`url(#${id})`}>
        {children}
        <rect x={x} y={y + h - bandH} width={w} height={bandH} fill={band} />
        <rect x={x} y={y + h - bandH} width={w} height={1.5} fill="#fff" opacity={0.35} />
      </g>
      <line
        x1={x + 14}
        x2={x + w - 14}
        y1={y + 10}
        y2={y + 10}
        stroke={stitch}
        strokeWidth={1.5}
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Komposisi visual hero tanpa foto stok:
 * panel lengkung (jendela mesin cuci) + tumpukan kain terlipat + label cucian + stempel.
 * Jika ada foto di assets/ dan `site.hero.photo` diisi, panel memakai foto dengan
 * treatment duotone hangat.
 */
export function HeroArt() {
  const { tag, stamp, photo, photoAlt } = site.hero;
  const usePhoto = hasImage(photo);

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] lg:max-w-none" aria-hidden={usePhoto ? undefined : true}>
      {/* Panel lengkung */}
      <div className="anim-rise absolute inset-x-[7%] top-0 bottom-[7%] overflow-hidden rounded-t-[999px] rounded-b-[2.25rem] bg-lagoon-800 shadow-lift" style={{ "--i": 2 } as CSSVars}>
        {usePhoto ? (
          <>
            <ResponsiveImage
              name={photo}
              alt={photoAlt}
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="absolute inset-0 size-full object-cover grayscale-[35%] sepia-[15%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lagoon-900/70 via-lagoon-800/10 to-transparent mix-blend-multiply" />
          </>
        ) : (
          <>
            <div className="crease-dark absolute inset-0" />
            {/* Jendela mesin cuci */}
            <div className="absolute top-[13%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full border border-linen-50/15 p-[7%]">
              <div className="relative size-full overflow-hidden rounded-full border-[10px] border-lagoon-700 bg-lagoon-900/60 shadow-[inset_0_10px_30px_rgb(0_0_0/0.35)]">
                <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" preserveAspectRatio="none">
                  <path d="M0 118 C 30 104, 60 132, 100 118 S 170 104, 200 118 V200 H0Z" fill="var(--color-lagoon-600)" opacity="0.9" />
                  <path d="M0 132 C 34 120, 66 146, 104 132 S 172 120, 200 132 V200 H0Z" fill="var(--color-lagoon-400)" opacity="0.45" />
                  <circle cx="62" cy="80" r="7" fill="none" stroke="var(--color-linen-50)" strokeOpacity="0.35" strokeWidth="2" />
                  <circle cx="132" cy="62" r="4" fill="none" stroke="var(--color-linen-50)" strokeOpacity="0.3" strokeWidth="2" />
                  <circle cx="148" cy="92" r="9" fill="none" stroke="var(--color-linen-50)" strokeOpacity="0.2" strokeWidth="2" />
                </svg>
                <div className="absolute top-[14%] left-[18%] h-[28%] w-[14%] rotate-[28deg] rounded-full bg-linen-50/10 blur-[2px]" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Tumpukan kain terlipat */}
      {!usePhoto && (
        <svg viewBox="0 0 400 300" className="absolute inset-x-0 bottom-[2%] w-full" role="presentation">
          <defs>
            <filter id="soft" x="-10%" y="-20%" width="120%" height="160%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#051f29" floodOpacity="0.22" />
            </filter>
          </defs>
          <Fold i={0} x={22} y={214} w={356} h={66} body="#ebe2d3" band="#d8cbb6" stitch="#b3a58e">
            {Array.from({ length: 9 }).map((_, k) => (
              <rect key={k} x={40 + k * 38} y={214} width={2} height={66} fill="#b3a58e" opacity={0.35} />
            ))}
          </Fold>
          <Fold i={1} x={44} y={164} w={318} h={58} body="#52c8b8" band="#12897e" stitch="#0b6b63" r={-1.2} />
          <Fold i={2} x={34} y={118} w={334} h={54} body="#8cc3d1" band="#5aa3b5" stitch="#18697d" r={0.8}>
            <rect x={34} y={134} width={334} height={3} fill="#18697d" opacity={0.35} />
          </Fold>
          <Fold i={3} x={64} y={76} w={276} h={50} body="#fbf8f3" band="#ebe2d3" stitch="#b3a58e" r={-0.6}>
            <rect x={110} y={76} width={12} height={50} fill="#23ab9b" />
            <rect x={128} y={76} width={4} height={50} fill="#23ab9b" />
          </Fold>
          <Fold i={4} x={104} y={40} w={196} h={42} body="#b9ece3" band="#88ddd0" stitch="#12897e" r={1.5}>
            <rect x={268} y={46} width={22} height={12} rx={2} fill="#0c3947" />
          </Fold>
        </svg>
      )}

      {/* Label cucian (hang tag) */}
      <div aria-hidden="true" className="absolute bottom-[30%] -left-1 sm:bottom-[34%] lg:-left-8">
        <div className="anim-swing">
          <div className="hang-tag flex items-center gap-3 bg-linen-50 py-3 pr-4 text-lagoon-800 shadow-tag">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lagoon-800 text-linen-50">
              <Check className="size-4" strokeWidth={2.5} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.6875rem] font-semibold tracking-[0.14em] text-linen-600 uppercase">{tag.code}</span>
              <span className="font-display text-lg font-semibold tracking-tight text-lagoon-900">{tag.title}</span>
              <span className="text-xs text-linen-600">{tag.note}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Stempel bulat berputar */}
      <div aria-hidden="true" className="anim-rise absolute top-[6%] right-0 size-28 sm:size-32 lg:-right-4" style={{ "--i": 6 } as CSSVars}>
        <div className="relative size-full rounded-full bg-aqua-500 text-lagoon-900 shadow-soft">
          <svg viewBox="0 0 120 120" className="animate-stamp absolute inset-0 size-full">
            <defs>
              <path id="stamp-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
            </defs>
            <text fontSize="9.5" fontWeight="700" fill="currentColor" style={{ textTransform: "uppercase" }}>
              <textPath href="#stamp-circle" textLength="274" lengthAdjust="spacing">
                {stamp}
              </textPath>
            </text>
          </svg>
          <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto size-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M12 3c3 4.2 6 7.4 6 11a6 6 0 0 1-12 0c0-3.6 3-6.8 6-11Z" fill="var(--color-linen-50)" />
            <path d="M9.4 14.6a2.8 2.8 0 0 0 2.6 2.6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
