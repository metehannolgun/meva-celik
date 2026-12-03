"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitQuote, type QuoteFormState } from "@/app/[lang]/iletisim/actions";
import { company } from "@/content/company";
import { STRUCTURE_KEYS } from "@/content/services";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { whatsappHref } from "@/lib/contact";

const initialState: QuoteFormState = { status: "idle" };

const field =
  "mt-2 w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-base text-steel placeholder:text-muted focus:bg-white aria-[invalid=true]:border-primer";

type QuoteFormProps = {
  locale: Locale;
  t: Dictionary["form"];
  structures: Dictionary["services"]["structures"];
  optional: string;
  /** Label of the call button shown when sending fails (e.g. "Ara"). */
  call: string;
};

export function QuoteForm({ locale, t, structures, optional, call }: QuoteFormProps) {
  const [state, action, pending] = useActionState(submitQuote, initialState);
  const startedAt = useRef(0);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? (state.values ?? {}) : {};

  // Stamp the mount time; the server rejects instant submissions. Added to the FormData at
  // submit time because React resets uncontrolled fields (incl. hidden inputs) after every action.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const formAction = (formData: FormData) => {
    formData.set("startedAt", String(startedAt.current));
    formData.set("lang", locale);
    return action(formData);
  };

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-media bg-surface p-8">
        <h3 className="text-2xl font-semibold">{t.successTitle}</h3>
        <p className="mt-3 text-muted">{t.successText}</p>
      </div>
    );
  }

  const err = (name: string) => errors[name]?.[0];
  const invalid = (name: string) => (err(name) ? true : undefined);
  const describedBy = (name: string) => (err(name) ? `${name}-err` : undefined);
  const fieldError = (name: string) =>
    err(name) && (
      <p id={`${name}-err`} className="mt-1 text-sm text-primer-dark">
        {err(name)}
      </p>
    );
  const opt = <span className="font-normal text-muted">{optional}</span>;

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state.status === "error" && (
        <div role="alert" className="rounded-xl bg-primer/10 px-4 py-3 text-primer-dark">
          <p>{state.message}</p>
          {state.sendFailed && (
            // Delivery failed (mail not reachable): do not lose the lead, hand over the direct channels.
            <p className="mt-3 flex flex-wrap gap-2">
              <a
                href={`tel:${company.phone}`}
                className="rounded-full bg-primer px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-primer-dark"
              >
                {call}
              </a>
              <a
                href={whatsappHref(company.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-primer-dark px-5 py-2.5 text-[15px] font-semibold hover:bg-primer/10"
              >
                WhatsApp
              </a>
            </p>
          )}
        </div>
      )}

      <fieldset aria-describedby={describedBy("structureType")}>
        <legend className="font-medium">{t.structureType}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {STRUCTURE_KEYS.map((key) => (
            <label key={key} className="cursor-pointer">
              <input
                type="radio"
                name="structureType"
                value={key}
                required
                defaultChecked={values.structureType === key}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-hairline px-4 py-2.5 text-[15px] font-medium peer-checked:border-steel peer-checked:bg-steel peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primer">
                {structures[key]}
              </span>
            </label>
          ))}
        </div>
        {fieldError("structureType")}
      </fieldset>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="area" className="font-medium">
            {t.area} {opt}
          </label>
          <input id="area" name="area" dir="ltr" inputMode="numeric" defaultValue={values.area} aria-invalid={invalid("area")} aria-describedby={describedBy("area")} className={`${field} text-start`} />
          {fieldError("area")}
        </div>
        <div>
          <label htmlFor="location" className="font-medium">
            {t.location} {opt}
          </label>
          <input id="location" name="location" defaultValue={values.location} autoComplete="address-level2" className={field} />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium">
            {t.name}
          </label>
          <input id="name" name="name" defaultValue={values.name} autoComplete="name" required aria-invalid={invalid("name")} aria-describedby={describedBy("name")} className={field} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="phone" className="font-medium">
            {t.phone}
          </label>
          <input id="phone" name="phone" dir="ltr" defaultValue={values.phone} type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={invalid("phone")} aria-describedby={describedBy("phone")} className={`${field} text-start`} />
          {fieldError("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="font-medium">
          {t.email} {opt}
        </label>
        <input id="email" name="email" dir="ltr" defaultValue={values.email} type="email" autoComplete="email" aria-invalid={invalid("email")} aria-describedby={describedBy("email")} className={`${field} text-start`} />
        {fieldError("email")}
      </div>

      <div>
        <label htmlFor="message" className="font-medium">
          {t.message} {opt}
        </label>
        <textarea
          id="message"
          name="message"
          defaultValue={values.message}
          rows={4}
          maxLength={2000}
          placeholder={t.messagePlaceholder}
          aria-invalid={invalid("message")}
          aria-describedby={describedBy("message")}
          className={field}
        />
        {fieldError("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="kvkk" defaultChecked={values.kvkk === "on"} required aria-invalid={invalid("kvkk")} aria-describedby={describedBy("kvkk")} className="mt-1 size-5 shrink-0 accent-primer" />
          <span>
            <Link href={localePath(locale, "/kvkk")} className="underline underline-offset-2 hover:text-primer">
              {t.kvkkLink}
            </Link>{" "}
            {t.kvkkText}
          </span>
        </label>
        {fieldError("kvkk")}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark disabled:opacity-60 md:w-auto"
      >
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
