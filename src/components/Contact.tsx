import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { ctaIsWhatsApp, telLink } from "@/lib/contact";
import { hasWhatsApp, waLink } from "@/lib/whatsapp";
import { ContactForm } from "./ContactForm";
import { Eyebrow } from "./Eyebrow";
import { WhatsAppIcon, socialIcon } from "./icons";
import { Reveal } from "./motion";

export function Contact() {
  const c = site.contactSection;
  const k = site.contact;
  // Tombol besar: WhatsApp bila itu tombol utama; selain itu telepon (jika ada nomornya).
  const usePhone = !ctaIsWhatsApp && k.phone !== "";
  // Rentang jam 12-jam (AM/PM) lebih panjang: jangan terpotong di tengah.
  const hourCls = site.locale.lang === "id" ? "" : "whitespace-nowrap";
  const DirectIcon = usePhone ? Phone : WhatsAppIcon;
  return (
    <section id={site.ui.ids.contact} aria-labelledby="contact-title" className="on-dark section-y relative overflow-hidden bg-cherry-800 text-flour-100">
      <div aria-hidden="true" className="gingham pointer-events-none absolute inset-0 text-cherry-700 opacity-50 [--check:3rem]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-64 -bottom-64 size-[48rem] bg-[radial-gradient(closest-side,rgb(244_197_66/0.22),transparent)]" />

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pr-8">
          <Reveal>
            <Eyebrow n={5} label={c.eyebrow} tone="light" />
          </Reveal>
          <Reveal delay={0.07}>
            <h2
              id="contact-title"
              className="mt-6 max-w-[12ch] text-[clamp(2.5rem,1.6rem+4vw,5.25rem)] leading-[1] tracking-[-0.03em] text-flour-50"
             
            >
              {c.title}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="measure mt-6 text-lead text-cherry-100">{c.intro}</p>
          </Reveal>

          {(usePhone || hasWhatsApp) && (
            <Reveal delay={0.2}>
              <a
                {...(usePhone
                  ? { href: telLink }
                  : { href: waLink(site.hero.primaryCtaMessage), target: "_blank", rel: "noopener noreferrer" })}
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-butter-400 py-4 pr-6 pl-5 font-semibold text-cherry-900 shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-butter-300 hover:shadow-lift active:translate-y-0"
              >
                <DirectIcon className="size-5" />
                {usePhone ? k.phoneDisplay : k.whatsappDisplay}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </Reveal>
          )}

          <Reveal delay={0.26}>
            <dl className="mt-12 grid gap-8 border-t border-flour-50/12 pt-10 sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-butter-300">
                  <MapPin className="size-4" aria-hidden="true" /> {site.ui.address}
                </dt>
                <dd className="mt-2 text-flour-100">
                  <a href={k.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {site.locale.formatAddress(k.address)}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-butter-300">
                  <Clock className="size-4" aria-hidden="true" /> {site.ui.hours}
                </dt>
                <dd className="mt-2 space-y-1 text-flour-100">
                  {k.hours.map((h) => (
                    <p key={h.days} className="flex justify-between gap-4 sm:block">
                      <span>{h.days}</span> <span className={`text-cherry-200 tabular-nums sm:ml-1 ${hourCls}`}>{h.time}</span>
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-butter-300">
                  <Mail className="size-4" aria-hidden="true" /> {site.ui.email}
                </dt>
                <dd className="mt-2">
                  <a href={`mailto:${k.email}`} className="text-flour-100 underline-offset-4 hover:underline">
                    {k.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-butter-300">{site.ui.social}</dt>
                <dd className="mt-3 flex gap-2">
                  {site.social.map((s) => {
                    const Icon = socialIcon[s.icon];
                    return (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.label} ${s.handle}`}
                        className="grid size-11 place-items-center rounded-full border border-flour-50/20 text-flour-50 transition-all duration-300 hover:-translate-y-0.5 hover:border-butter-300 hover:bg-butter-400 hover:text-cherry-900"
                      >
                        <Icon className="size-5" />
                      </a>
                    );
                  })}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div id={site.ui.ids.form} className="scroll-mt-28 relative rounded-[var(--radius-card)] bg-flour-50 p-6 text-flour-800 shadow-lift sm:p-9 lg:p-11">
            <div className="absolute -top-5 right-6 inline-flex rotate-3 items-center gap-2 rounded-full bg-berry-500 py-1.5 pr-4 pl-3 font-script text-xl leading-none font-bold text-flour-50 shadow-card sm:right-9">
              <span className="relative grid size-3 place-items-center">
                <span className="absolute size-3 animate-ping rounded-full bg-flour-50/40 motion-reduce:hidden" />
                <span className="size-1.5 rounded-full bg-flour-50" />
              </span>
              {c.formBadge}
            </div>
            <h3 className="text-h3">{c.formTitle}</h3>
            <p className="mt-2 mb-8 text-[0.975rem] text-flour-600">{c.formNote}</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
