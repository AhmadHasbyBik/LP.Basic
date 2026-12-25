"use client";

import { AnimatePresence, m } from "framer-motion";
import { CircleAlert, CircleCheckBig, LoaderCircle, Phone, RotateCcw, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ctaIsWhatsApp, telLink } from "@/lib/contact";
import { hasWhatsApp, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

type Status = "idle" | "loading" | "success" | "error";
type Field = "name" | "phone" | "message";
type Errors = Partial<Record<Field, string>>;

const ENDPOINT = "/api/contact.php";
const t = site.ui.form;
/** Sama dengan validasi nama di public/api/contact.php. */
const NAME_PATTERN = /^[\p{L}\p{M}\p{N} .,'’&()/-]+$/u;

/** Sama dengan validasi nomor di public/api/contact.php. */
function isPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return site.locale.phoneRule === "id"
    ? /^(0|62)8\d{7,12}$/.test(digits)
    : /^\+?[\d ().\/-]+$/.test(phone.trim()) && digits.length >= 7 && digits.length <= 15;
}

function validate(v: Record<Field, string>): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = t.nameShort;
  else if (v.name.trim().length > 80) e.name = t.nameLong;
  else if (!NAME_PATTERN.test(v.name.trim()) || !/\p{L}/u.test(v.name))
    e.name = t.nameInvalid;
  if (!isPhone(v.phone)) e.phone = t.phoneInvalid;
  if (v.message.trim().length < 10) e.message = t.messageShort;
  else if (v.message.trim().length > 1500) e.message = t.messageLong;
  return e;
}

export function ContactForm() {
  const f = site.contactSection.form;
  const [values, setValues] = useState<Record<Field, string>>({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const mountedAt = useRef(0);
  const prefill = useRef("");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  // Tombol ajakan yang mengarah ke formulir membawa contoh pesan (lihat ctaProps).
  // Pesan yang sudah diketik pengunjung tidak pernah ditimpa.
  useEffect(() => {
    if (ctaIsWhatsApp) return;
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLElement>("a[data-message]") : null;
      const message = link?.dataset.message;
      if (!message) return;
      setStatus((s) => (s === "success" ? "idle" : s));
      setValues((v) => {
        if (v.message.trim() && v.message !== prefill.current) return v;
        prefill.current = message;
        return { ...v, message };
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error") statusRef.current?.focus({ preventScroll: true });
  }, [status]);

  const onChange = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };
  const onBlur = (k: Field) => () => {
    setTouched((prev) => ({ ...prev, [k]: true }));
    setErrors(validate(values));
  };

  const waFollowUp = () =>
    waLink(
      t.followUp(site.brand.name, {
        name: values.name.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
      }),
    );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, phone: true, message: true });
    if (Object.keys(errs).length) {
      const first = (Object.keys(errs) as Field[])[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    setStatus("loading");
    setServerMsg("");
    const data = new FormData(e.currentTarget);
    data.set("elapsed", String(Date.now() - mountedAt.current));

    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; message?: string; errors?: Errors } | null;
      if (res.ok && json?.ok) {
        setStatus("success");
        return;
      }
      if (json?.errors) setErrors(json.errors);
      setServerMsg(json?.message || f.errorFallback);
      setStatus("error");
    } catch {
      setServerMsg(f.errorFallback);
      setStatus("error");
    }
  }

  const inputCls = (k: Field) =>
    `mt-2 block w-full rounded-2xl border bg-white px-4 py-3.5 text-base text-linen-900 placeholder:text-linen-500 shadow-[inset_0_1px_2px_rgb(12_57_71/0.06)] transition-[border-color,box-shadow] duration-200 outline-none focus:border-lagoon-600 focus:ring-4 focus:ring-lagoon-600/15 disabled:opacity-60 ${
      errors[k] && touched[k] ? "border-danger focus:border-danger focus:ring-danger/15" : "border-linen-300 hover:border-linen-400"
    }`;

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <m.div
            key="success"
            ref={statusRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex min-h-[26rem] flex-col items-start justify-center outline-none"
          >
            <m.span
              initial={{ scale: 0.6, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              className="grid size-16 place-items-center rounded-full bg-lagoon-800 text-aqua-400"
            >
              <CircleCheckBig className="size-8" strokeWidth={1.8} aria-hidden="true" />
            </m.span>
            <h3 className="mt-7 text-h3 font-medium">{f.successTitle}</h3>
            <p className="mt-3 max-w-[40ch] text-linen-700">{f.successText}</p>
            {hasWhatsApp && (
              <a
                href={waFollowUp()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-lagoon-800 px-6 py-4 font-semibold text-linen-50 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-lagoon-700 hover:shadow-lift"
              >
                <WhatsAppIcon className="size-5 text-aqua-400" />
                {f.successCta}
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setValues({ name: "", phone: "", message: "" });
                setTouched({});
                setErrors({});
                setStatus("idle");
              }}
              className="mt-4 text-sm font-medium text-linen-600 underline-offset-4 hover:text-lagoon-900 hover:underline"
            >
              {t.another}
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-describedby="cf-privacy"
            className="space-y-5"
          >
            <div>
              <label htmlFor="cf-name" className="text-sm font-semibold text-lagoon-900">
                {f.nameLabel}
              </label>
              <input
                id="cf-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                placeholder={f.namePlaceholder}
                value={values.name}
                onChange={onChange("name")}
                onBlur={onBlur("name")}
                disabled={status === "loading"}
                aria-invalid={Boolean(errors.name && touched.name)}
                aria-describedby={errors.name && touched.name ? "cf-name-err" : undefined}
                className={inputCls("name")}
              />
              {errors.name && touched.name && (
                <p id="cf-name-err" className="mt-2 text-sm text-danger">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="cf-phone" className="text-sm font-semibold text-lagoon-900">
                {f.phoneLabel}
              </label>
              <input
                id="cf-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={site.locale.phoneRule === "id" ? 20 : 30}
                placeholder={f.phonePlaceholder}
                value={values.phone}
                onChange={onChange("phone")}
                onBlur={onBlur("phone")}
                disabled={status === "loading"}
                aria-invalid={Boolean(errors.phone && touched.phone)}
                aria-describedby={errors.phone && touched.phone ? "cf-phone-err" : undefined}
                className={inputCls("phone")}
              />
              {errors.phone && touched.phone && (
                <p id="cf-phone-err" className="mt-2 text-sm text-danger">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="cf-message" className="text-sm font-semibold text-lagoon-900">
                  {f.messageLabel}
                </label>
                <span className="text-xs text-linen-600 tabular-nums" aria-hidden="true">
                  {values.message.length}/1500
                </span>
              </div>
              <textarea
                id="cf-message"
                name="message"
                rows={4}
                required
                maxLength={1500}
                placeholder={f.messagePlaceholder}
                value={values.message}
                onChange={onChange("message")}
                onBlur={onBlur("message")}
                disabled={status === "loading"}
                aria-invalid={Boolean(errors.message && touched.message)}
                aria-describedby={errors.message && touched.message ? "cf-message-err" : undefined}
                className={`${inputCls("message")} resize-y`}
              />
              {errors.message && touched.message && (
                <p id="cf-message-err" className="mt-2 text-sm text-danger">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Honeypot: tidak terlihat oleh manusia, sering diisi bot */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="cf-company">{t.honeypot}</label>
              <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <AnimatePresence>
              {status === "error" && (
                <m.div
                  ref={statusRef}
                  tabIndex={-1}
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden outline-none"
                >
                  <div className="flex gap-3 rounded-2xl bg-danger-soft p-4 text-sm text-danger">
                    <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">{f.errorTitle}</p>
                      <p className="mt-1 text-linen-800">{serverMsg}</p>
                      {hasWhatsApp ? (
                        <a
                          href={waFollowUp()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 font-semibold text-lagoon-800 underline underline-offset-4"
                        >
                          <WhatsAppIcon className="size-4" /> {t.sendViaWhatsApp}
                        </a>
                      ) : (
                        site.contact.phone && (
                          <a href={telLink} className="mt-2 inline-flex items-center gap-1.5 font-semibold text-lagoon-800 underline underline-offset-4">
                            <Phone className="size-4" aria-hidden="true" /> {t.call} {site.contact.phoneDisplay}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-lagoon-800 px-7 py-4 font-semibold text-linen-50 shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-lagoon-700 hover:shadow-lift active:translate-y-0 active:shadow-soft disabled:pointer-events-none disabled:bg-lagoon-600"
              >
                {status === "loading" ? (
                  <>
                    <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
                    {f.sending}
                  </>
                ) : status === "error" ? (
                  <>
                    <RotateCcw className="size-5" aria-hidden="true" />
                    {f.retry}
                  </>
                ) : (
                  <>
                    {f.submit}
                    <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </>
                )}
              </button>
              <p id="cf-privacy" className="max-w-[30ch] text-xs leading-relaxed text-linen-600">
                {f.privacy}
              </p>
            </div>
            <p className="sr-only" aria-live="polite">
              {status === "loading" ? f.sending : ""}
            </p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
