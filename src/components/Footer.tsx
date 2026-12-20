import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { Year } from "./Year";
import { socialIcon } from "./icons";

export function Footer() {
  const k = site.contact;
  return (
    <footer className="on-dark relative overflow-hidden bg-cobalt-950 text-cobalt-100">
      {/* Signature: kanopi toko di atas footer */}
      <div aria-hidden="true" className="awning relative h-14 [--awning-a:var(--color-butter-400)] [--awning-b:var(--color-flour-50)] [--w:3rem] md:h-16 md:[--w:3.5rem]" />
      <div className="container-x relative pt-16 pb-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-[38ch] text-cobalt-200">{site.brand.summary}</p>
          </div>

          <nav aria-label="Menu footer" className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-butter-300 uppercase">Menu</h2>
            <ul className="mt-5 space-y-3">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-cobalt-100 transition-colors hover:text-butter-300">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-butter-300 uppercase">Kontak</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-butter-300">
                  WhatsApp {k.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${k.email}`} className="transition-colors hover:text-butter-300">
                  {k.email}
                </a>
              </li>
              <li className="text-cobalt-200">
                {k.address.street}, {k.address.locality}
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-butter-300 uppercase">Ikuti kami</h2>
            <ul className="mt-5 space-y-3">
              {site.social.map((s) => {
                const Icon = socialIcon[s.icon];
                return (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-butter-300"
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
          className="pointer-events-none mt-16 font-display text-[clamp(4.5rem,17.5vw,17rem)] leading-[0.85] tracking-[-0.04em] whitespace-nowrap text-butter-400 select-none md:mt-20"
        >
          {site.brand.shortName.toLowerCase()}
          <span className="text-berry-500">.</span>
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-flour-50/10 pt-8 text-sm text-cobalt-200 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> {site.brand.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <p>{site.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
