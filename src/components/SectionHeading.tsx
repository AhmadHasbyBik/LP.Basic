import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./motion";

/**
 * Judul section. `split` → judul kiri, intro kanan (komposisi asimetris).
 */
export function SectionHeading({
  id,
  n,
  eyebrow,
  title,
  intro,
  split = false,
  tone = "dark",
  className = "",
}: {
  id: string;
  n: number;
  eyebrow: string;
  title: string;
  intro?: string;
  split?: boolean;
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <div className={`${split ? "grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10" : ""} ${className}`}>
      <div className={split ? "lg:col-span-7" : ""}>
        <Reveal>
          <Eyebrow n={n} label={eyebrow} tone={tone} />
        </Reveal>
        <Reveal delay={0.07}>
          <h2 id={id} className={`mt-6 max-w-[16ch] text-h2 font-medium ${light ? "text-linen-50" : ""}`}>
            {title}
          </h2>
        </Reveal>
      </div>
      {intro && (
        <Reveal delay={0.14} className={split ? "lg:col-span-5 lg:pb-2" : "mt-6"}>
          <p className={`measure text-lead ${light ? "text-lagoon-100" : "text-linen-700"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
