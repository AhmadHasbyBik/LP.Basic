import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { Year } from "./Year";
import { socialIcon } from "./icons";

export function Footer() {
  const k = site.contact;
  return (
    <footer className="on-dark relative overflow-hidden bg-pine-950 text-pine-100">
      <div className="container-x relative pt-20 pb-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-[38ch] text-pine-200">{site.brand.summary}</p>
          </div>

          <nav aria-label="Menu footer" className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-marigold-300 uppercase">Menu</h2>
            <ul className="mt-5 space-y-3">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-pine-100 transition-colors hover:text-marigold-300">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-marigold-300 uppercase">Kontak</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-marigold-300">
                  WhatsApp {k.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${k.email}`} className="transition-colors hover:text-marigold-300">
                  {k.email}
                </a>
              </li>
              <li className="text-pine-200">
                {k.address.street}, {k.address.locality}
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-marigold-300 uppercase">Ikuti kami</h2>
            <ul className="mt-5 space-y-3">
              {site.social.map((s) => {
                const Icon = socialIcon[s.icon];
                return (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-marigold-300"
                    >
                      <Icon className="size-4" />
                      {s.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Signature: wordmark oversized */}
        <p
          aria-hidden="true"
          className="text-outline pointer-events-none mt-16 font-display text-[clamp(6rem,44vw,43rem)] leading-[0.78] font-semibold tracking-[-0.06em] text-pine-700 select-none md:mt-20"
          style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
        >
          {site.brand.shortName.toLowerCase()}
          <span style={{ WebkitTextStroke: 0, WebkitTextFillColor: "var(--color-marigold-500)" }}>
            .
          </span>
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-linen-50/10 pt-8 text-sm text-pine-200 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> {site.brand.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <p>{site.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
