import { site } from "@/content/site";
import { CoffeeBeanIcon } from "./icons";
import { ResponsiveImage, hasImage } from "./ResponsiveImage";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

/** Rosetta latte art: bulan sabit bertumpuk + hati + garis tarik. */
function LatteArt() {
  const layers = Array.from({ length: 4 }).map((_, k) => {
    const y = 130 - k * 14;
    const w = 42 - k * 7;
    const h = 12 - k * 1.2;
    return `M${100 - w} ${y} Q100 ${y + h * 2.1} ${100 + w} ${y} Q100 ${y + h * 0.9} ${100 - w} ${y}Z`;
  });
  return (
    <g fill="var(--color-milk)">
      {layers.map((d) => (
        <path key={d} d={d} />
      ))}
      <path d="M100 64c-5-8-17-7-17 2 0 7 9 11 17 17 8-6 17-10 17-17 0-9-12-10-17-2Z" />
      <path d="M100 56V152" stroke="var(--color-milk)" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** Secangkir kopi tampak atas di atas lepek, lengkap dengan sendok. */
function Cup() {
  return (
    <svg viewBox="0 0 240 240" className="size-full overflow-visible" role="presentation">
      <defs>
        <radialGradient id="crema" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#c99566" />
          <stop offset="55%" stopColor="#9a6238" />
          <stop offset="100%" stopColor="#5b3219" />
        </radialGradient>
        <filter id="cup-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="6" dy="12" stdDeviation="10" floodColor="#170f0a" floodOpacity="0.35" />
        </filter>
      </defs>
      {/* lepek */}
      <circle cx="120" cy="120" r="112" fill="var(--color-oat-50)" filter="url(#cup-shadow)" />
      <circle cx="120" cy="120" r="96" fill="none" stroke="var(--color-oat-200)" strokeWidth="2" />
      {/* sendok */}
      <g transform="rotate(-38 120 120)">
        <rect x="114" y="196" width="12" height="40" rx="6" fill="var(--color-roast-200)" />
        <ellipse cx="120" cy="190" rx="11" ry="15" fill="var(--color-roast-200)" />
      </g>
      {/* gagang cangkir */}
      <rect x="186" y="106" width="44" height="28" rx="14" fill="#fff" filter="url(#cup-shadow)" />
      {/* cangkir */}
      <circle cx="120" cy="120" r="80" fill="#fff" filter="url(#cup-shadow)" />
      <circle cx="120" cy="120" r="70" fill="url(#crema)" />
      <circle cx="120" cy="120" r="70" fill="none" stroke="#3d2010" strokeOpacity="0.35" strokeWidth="3" />
      <g transform="translate(20 20)">
        <LatteArt />
      </g>
      {/* kilau di bibir cangkir */}
      <path d="M62 82a74 74 0 0 1 40-32" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const beans = [
  { top: "6%", left: "10%", size: "2.25rem", r: -24 },
  { top: "64%", left: "4%", size: "1.75rem", r: 48 },
  { top: "78%", left: "70%", size: "2.5rem", r: 12 },
  { top: "14%", left: "78%", size: "1.5rem", r: 80 },
  { top: "86%", left: "36%", size: "1.6rem", r: -60 },
];

/**
 * Komposisi visual hero tanpa foto stok:
 * panel terakota berkontur + cangkir latte tampak atas + uap + biji kopi +
 * kartu profil biji + segel bergerigi. Jika ada foto di assets/ dan
 * `site.hero.photo` diisi, panel memakai foto dengan treatment hangat.
 */
export function HeroArt() {
  const { roastCard, seal, photo, photoAlt } = site.hero;
  const usePhoto = hasImage(photo);

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] lg:max-w-none" aria-hidden={usePhoto ? undefined : true}>
      {/* Panel */}
      <div
        className="anim-rise absolute inset-x-[5%] top-[3%] bottom-[9%] overflow-hidden rounded-[2.75rem] bg-clay-500 shadow-lift"
        style={{ "--i": 2 } as CSSVars}
      >
        {usePhoto ? (
          <>
            <ResponsiveImage
              name={photo}
              alt={photoAlt}
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="absolute inset-0 size-full object-cover sepia-[20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-roast-900/70 via-roast-800/10 to-transparent" />
          </>
        ) : (
          <>
            <div className="contours absolute inset-0 text-clay-700 opacity-40" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgb(255_255_255/0.22),transparent_60%)]" />
            {beans.map((b, i) => (
              <span
                key={i}
                className="anim-drop absolute text-roast-800"
                style={{ top: b.top, left: b.left, width: b.size, height: b.size, "--i": i, "--r": `${b.r}deg` } as CSSVars}
              >
                <svg viewBox="0 0 24 24" className="size-full">
                  <ellipse cx="12" cy="12" rx="7" ry="9.6" fill="currentColor" />
                  <path d="M12 2.6c-2.6 3.2 2 5.6 0 9.4s-2.4 5.6 0 9.4" fill="none" stroke="var(--color-clay-500)" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </span>
            ))}
            {/* cangkir */}
            <div className="absolute top-[16%] left-1/2 aspect-square w-[72%] -translate-x-[54%]">
              <Cup />
              {/* uap */}
              <svg viewBox="0 0 100 60" className="absolute -top-[14%] left-[22%] w-[46%] overflow-visible" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                <path className="anim-steam" style={{ "--i": 0 } as CSSVars} d="M30 58c-8-10 8-16 0-26s6-16 0-26" />
                <path className="anim-steam" style={{ "--i": 1 } as CSSVars} d="M52 58c-8-10 8-16 0-26s6-16 0-26" />
                <path className="anim-steam" style={{ "--i": 2 } as CSSVars} d="M74 58c-8-10 8-16 0-26s6-16 0-26" />
              </svg>
            </div>
          </>
        )}
      </div>

      {/* Kartu profil biji */}
      <div className="absolute bottom-0 -left-1 w-[15.5rem] sm:w-[17rem] lg:-left-10">
        <div className="anim-pop rounded-[1.25rem] bg-oat-50 p-4 text-roast-900 shadow-card ring-1 ring-roast-800/8 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[0.625rem] font-semibold tracking-[0.16em] text-oat-500 uppercase">{roastCard.code}</span>
            <CoffeeBeanIcon className="size-4 text-clay-600" />
          </div>
          <p className="mt-1.5 font-serif text-[1.75rem] leading-none text-roast-900 italic">{roastCard.origin}</p>
          <dl className="mt-3 space-y-1.5 border-t border-dashed border-roast-800/20 pt-3 text-xs">
            {roastCard.rows.map((r) => (
              <div key={r.k} className="flex justify-between gap-3">
                <dt className="text-oat-600">{r.k}</dt>
                <dd className="font-semibold text-roast-800">{r.v}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3">
              <dt className="text-oat-600">{site.ui.roast}</dt>
              <dd className="flex gap-1">
                {Array.from({ length: 5 }).map((_, k) => (
                  <span key={k} className={`size-2.5 rounded-full ${k < roastCard.roastLevel ? "bg-clay-500" : "bg-roast-800/12"}`} />
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Segel bergerigi berputar */}
      <div className="anim-rise absolute top-0 right-0 size-28 sm:size-32 lg:-right-5" style={{ "--i": 6 } as CSSVars}>
        <div className="scallop absolute inset-0 bg-roast-800" />
        <svg viewBox="0 0 120 120" className="animate-seal absolute inset-0 size-full text-oat-50">
          <defs>
            <path id="seal-circle" d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
          </defs>
          <text fontSize="9" fontWeight="700" fill="currentColor" letterSpacing="0.5" style={{ textTransform: "uppercase" }}>
            <textPath href="#seal-circle" textLength="255" lengthAdjust="spacing">
              {seal}
            </textPath>
          </text>
        </svg>
        <span className="absolute inset-0 m-auto grid size-11 place-items-center rounded-full bg-clay-500 text-roast-900">
          <CoffeeBeanIcon className="size-6" strokeWidth={1.8} />
        </span>
      </div>
    </div>
  );
}
