import { site } from "@/content/site";
import { ResponsiveImage, hasImage } from "./ResponsiveImage";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

/* Segmen croissant diletakkan di busur (bulan sabit), ujungnya melengkung ke bawah */
const croissant = [
  { x: -60, y: 44, rx: 21, ry: 11, r: -70 },
  { x: 60, y: 44, rx: 21, ry: 11, r: 70 },
  { x: -39, y: 13, rx: 25, ry: 21, r: -36 },
  { x: 39, y: 13, rx: 25, ry: 21, r: 36 },
  { x: 0, y: 0, rx: 30, ry: 26, r: 0 },
];

/** Sourdough bulat, baguette, dan croissant (SVG, tanpa foto). */
function Breads() {
  return (
    <svg viewBox="0 0 400 340" className="size-full overflow-visible" role="presentation">
      <defs>
        <radialGradient id="boule" cx="42%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#f3c87f" />
          <stop offset="45%" stopColor="#d6913f" />
          <stop offset="85%" stopColor="#a85c1e" />
          <stop offset="100%" stopColor="#7d3e12" />
        </radialGradient>
        <linearGradient id="baguette" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#eab468" />
          <stop offset="100%" stopColor="#b5651f" />
        </linearGradient>
        <radialGradient id="croissant" cx="45%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f2c173" />
          <stop offset="55%" stopColor="#cf8433" />
          <stop offset="100%" stopColor="#97511a" />
        </radialGradient>
        <filter id="bread-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#4a0c1a" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* baguette (di belakang) */}
      <g className="anim-bake" style={{ "--i": 0 } as CSSVars}>
        <g transform="rotate(-24 270 150)" filter="url(#bread-shadow)">
          <rect x="150" y="125" width="250" height="52" rx="26" fill="url(#baguette)" />
          {[195, 245, 295, 345].map((x) => (
            <ellipse key={x} cx={x} cy="148" rx="19" ry="6.5" transform={`rotate(-18 ${x} 148)`} fill="#f6deae" opacity="0.92" />
          ))}
        </g>
      </g>

      {/* sourdough bulat */}
      <g className="anim-bake" style={{ "--i": 1 } as CSSVars}>
        <g filter="url(#bread-shadow)">
          <ellipse cx="160" cy="236" rx="112" ry="94" fill="url(#boule)" />
        </g>
        {/* sayatan diagonal ("ear") */}
        <path d="M92 262C122 214 168 186 228 178" fill="none" stroke="#7d3e12" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" transform="translate(3 7)" />
        <path d="M92 262C122 214 168 186 228 178" fill="none" stroke="#f6deae" strokeWidth="10" strokeLinecap="round" />
        {[
          [120, 176, 2.4],
          [150, 162, 1.8],
          [196, 170, 2.6],
          [222, 186, 1.6],
          [108, 196, 1.5],
          [170, 154, 1.4],
        ].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity="0.7" />
        ))}
      </g>

      {/* croissant */}
      <g className="anim-bake" style={{ "--i": 2 } as CSSVars}>
        <g transform="translate(300 268)" filter="url(#bread-shadow)">
          {croissant.map((c) => (
            <g key={`${c.x}`} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
              <ellipse rx={c.rx} ry={c.ry} fill="url(#croissant)" stroke="#8e4e17" strokeOpacity="0.45" strokeWidth="1.6" />
              <ellipse cx={-c.rx * 0.2} cy={-c.ry * 0.45} rx={c.rx * 0.45} ry={c.ry * 0.18} fill="#fff" opacity="0.28" />
            </g>
          ))}
        </g>
      </g>

      {/* uap hangat */}
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round">
        <path className="anim-steam" style={{ "--i": 0 } as CSSVars} d="M130 132c-8-10 8-16 0-26s6-16 0-26" />
        <path className="anim-steam" style={{ "--i": 1 } as CSSVars} d="M160 124c-8-10 8-16 0-26s6-16 0-26" />
        <path className="anim-steam" style={{ "--i": 2 } as CSSVars} d="M190 132c-8-10 8-16 0-26s6-16 0-26" />
      </g>
    </svg>
  );
}

/**
 * Komposisi visual hero tanpa foto stok:
 * panel mentega dengan kanopi toko bergaris + kain gingham + roti-roti hangat +
 * kartu "keluar oven berikutnya" + stiker bulat. Jika ada foto di assets/ dan
 * `site.hero.photo` diisi, panel memakai foto.
 */
export function HeroArt() {
  const { ovenCard, sticker, photo, photoAlt } = site.hero;
  const usePhoto = hasImage(photo);

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] lg:max-w-none" aria-hidden={usePhoto ? undefined : true}>
      {/* Panel */}
      <div
        className="anim-rise absolute inset-x-[5%] top-[3%] bottom-[9%] overflow-hidden rounded-[2.5rem] bg-butter-300 shadow-lift"
        style={{ "--i": 2 } as CSSVars}
      >
        {usePhoto ? (
          <>
            <ResponsiveImage
              name={photo}
              alt={photoAlt}
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cherry-950/50 via-transparent to-transparent" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_45%_48%,rgb(255_251_243/0.85),transparent_55%)]" />
            {/* kain gingham */}
            <div className="gingham absolute inset-x-0 bottom-0 h-[38%] bg-flour-50 text-cherry-600 [--check:1.625rem]" />
            <div className="absolute inset-x-0 bottom-[38%] h-1.5 bg-cherry-700/15" />
            {/* roti */}
            <div className="absolute inset-x-[4%] bottom-[11%] aspect-[400/340]">
              <Breads />
            </div>
          </>
        )}
        {/* kanopi toko */}
        <div className="awning absolute inset-x-0 top-0 h-[16%] [--w:2.5rem] sm:[--w:2.75rem]" />
      </div>

      {/* Kartu keluar oven berikutnya */}
      <div className="absolute bottom-0 -left-1 w-[14.5rem] sm:w-[16rem] lg:-left-10">
        <div className="anim-pop rounded-[1.25rem] bg-flour-50 p-4 text-cherry-950 shadow-card ring-1 ring-cherry-900/8 sm:p-5">
          <p className="text-[0.625rem] font-bold tracking-[0.16em] text-flour-500 uppercase">{ovenCard.label}</p>
          <p className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-[2.25rem] leading-none tracking-[-0.02em]">{ovenCard.time}</span>
            <span className="font-script text-xl leading-none font-bold text-berry-600">{ovenCard.item}</span>
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-cherry-100">
            <div className="anim-fill h-full w-[72%] rounded-full bg-[linear-gradient(90deg,var(--color-butter-400),var(--color-crust-500))]" />
          </div>
        </div>
      </div>

      {/* Stiker bulat */}
      <div className="anim-rise absolute top-[7%] right-0 size-28 sm:size-32 lg:-right-5" style={{ "--i": 6 } as CSSVars}>
        <div className="anim-wobble grid size-full place-items-center rounded-full bg-berry-500 text-center text-flour-50 shadow-lift">
          <span className="absolute inset-[7px] rounded-full border-2 border-dashed border-flour-50/45" />
          <span className="leading-none">
            <span className="block font-display text-[1.75rem] sm:text-[2rem]">{sticker.top}</span>
            <span className="mt-1 block font-script text-lg font-bold sm:text-xl">{sticker.bottom}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
