import { Fragment } from "react";
import { site } from "@/content/site";
import { telLink } from "@/lib/contact";
import { hasWhatsApp, waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { Year } from "./Year";
import { socialIcon } from "./icons";

export function Footer() {
  const k = site.contact;
  const f = site.ui.footer;
  // Email edisi Inggris lebih panjang: di kolom sempit boleh pindah baris setelah "@" atau sebelum titik.
  const emailParts = site.locale.lang === "id" ? [k.email] : k.email.split(/(?<=@)|(?=\.)/);
  return (
    <footer className="on-dark relative overflow-hidden bg-lagoon-950 text-lagoon-100">
      <div className="container-x relative pt-20 pb-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-[38ch] text-lagoon-200">{site.brand.summary}</p>
          </div>

          <nav aria-label={f.navLabel} className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-aqua-300 uppercase">{f.menu}</h2>
            <ul className="mt-5 space-y-3">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-lagoon-100 transition-colors hover:text-aqua-300">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-aqua-300 uppercase">{f.contact}</h2>
            <ul className="mt-5 space-y-3">
              {hasWhatsApp && (
                <li>
                  <a href={waLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-aqua-300">
                    WhatsApp {k.whatsappDisplay}
                  </a>
                </li>
              )}
              {k.phone && (
                <li>
                  <a href={telLink} className="transition-colors hover:text-aqua-300">
                    {k.phoneDisplay}
                  </a>
                </li>
              )}
              <li>
                <a href={`mailto:${k.email}`} className="transition-colors hover:text-aqua-300">
                  {emailParts.map((part, i) => (
                    <Fragment key={part}>
                      {i > 0 && <wbr />}
                      {part}
                    </Fragment>
                  ))}
                </a>
              </li>
              <li className="text-lagoon-200">
                {k.address.street}, {k.address.locality}
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-aqua-300 uppercase">{f.follow}</h2>
            <ul className="mt-5 space-y-3">
              {site.social.map((s) => {
                const Icon = socialIcon[s.icon];
                return (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-aqua-300"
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
          className="text-outline pointer-events-none mt-16 font-display text-[clamp(6rem,44vw,43rem)] leading-[0.78] font-semibold tracking-[-0.06em] text-lagoon-700 select-none md:mt-20"
          style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144', fontSize: site.brand.wordmarkSize || undefined }}
        >
          {site.brand.shortName.toLowerCase()}
          <span style={{ WebkitTextStroke: 0, WebkitTextFillColor: "var(--color-aqua-500)" }}>
            .
          </span>
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-linen-50/10 pt-8 text-sm text-lagoon-200 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> {site.brand.legalName}. {f.rights}
          </p>
          <p>{site.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
