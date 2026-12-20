import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { Year } from "./Year";
import { socialIcon } from "./icons";

export function Footer() {
  const k = site.contact;
  return (
    <footer className="on-dark relative overflow-hidden bg-roast-950 text-roast-100">
      <div aria-hidden="true" className="contours pointer-events-none absolute inset-0 text-roast-800 opacity-50" />
      <div className="container-x relative pt-20 pb-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-[38ch] text-roast-200">{site.brand.summary}</p>
          </div>

          <nav aria-label="Menu footer" className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-clay-300 uppercase">Menu</h2>
            <ul className="mt-5 space-y-3">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-roast-100 transition-colors hover:text-clay-300">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-clay-300 uppercase">Kontak</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-clay-300">
                  WhatsApp {k.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${k.email}`} className="transition-colors hover:text-clay-300">
                  {k.email}
                </a>
              </li>
              <li className="text-roast-200">
                {k.address.street}, {k.address.locality}
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-clay-300 uppercase">Ikuti kami</h2>
            <ul className="mt-5 space-y-3">
              {site.social.map((s) => {
                const Icon = socialIcon[s.icon];
                return (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-clay-300"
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

        {/* Signature: wordmark oversized (serif italic, garis luar) */}
        <p
          aria-hidden="true"
          className="text-outline pointer-events-none mt-16 pb-[0.2em] font-serif text-[clamp(6rem,36vw,36rem)] leading-[0.8] tracking-[-0.04em] whitespace-nowrap text-roast-600 italic select-none md:mt-20"
        >
          {site.brand.shortName.toLowerCase()}
          <span style={{ WebkitTextStroke: 0, WebkitTextFillColor: "var(--color-clay-500)" }}>.</span>
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-oat-50/10 pt-8 text-sm text-roast-200 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> {site.brand.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <p>{site.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
