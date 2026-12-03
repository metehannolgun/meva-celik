"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitQuote, type QuoteFormState } from "@/app/iletisim/actions";
import { STRUCTURE_KEYS, STRUCTURE_LABELS } from "@/content/services";

const initialState: QuoteFormState = { status: "idle" };

const field =
  "mt-2 w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-base text-steel placeholder:text-muted focus:bg-white aria-[invalid=true]:border-primer";

export function QuoteForm() {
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
    return action(formData);
  };

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-media bg-surface p-8">
        <h3 className="text-2xl font-semibold">Talebiniz bize ulaştı</h3>
        <p className="mt-3 text-muted">
          Teşekkürler. Talebinizi inceleyip en kısa sürede sizinle iletişime geçeceğiz.
        </p>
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

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state.status === "error" && (
        <p role="alert" className="rounded-xl bg-primer/10 px-4 py-3 text-primer-dark">
          {state.message}
        </p>
      )}

      <fieldset aria-describedby={describedBy("structureType")}>
        <legend className="font-medium">Yapı / hizmet türü</legend>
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
                {STRUCTURE_LABELS[key]}
              </span>
            </label>
          ))}
        </div>
        {fieldError("structureType")}
      </fieldset>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="area" className="font-medium">
            Yaklaşık alan, m² <span className="font-normal text-muted">(isteğe bağlı)</span>
          </label>
          <input id="area" name="area" inputMode="numeric" defaultValue={values.area} aria-invalid={invalid("area")} aria-describedby={describedBy("area")} className={field} />
          {fieldError("area")}
        </div>
        <div>
          <label htmlFor="location" className="font-medium">
            Şehir / ilçe <span className="font-normal text-muted">(isteğe bağlı)</span>
          </label>
          <input id="location" name="location" defaultValue={values.location} autoComplete="address-level2" className={field} />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium">
            Ad soyad
          </label>
          <input id="name" name="name" defaultValue={values.name} autoComplete="name" required aria-invalid={invalid("name")} aria-describedby={describedBy("name")} className={field} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="phone" className="font-medium">
            Telefon
          </label>
          <input id="phone" name="phone" defaultValue={values.phone} type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={invalid("phone")} aria-describedby={describedBy("phone")} className={field} />
          {fieldError("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="font-medium">
          E-posta <span className="font-normal text-muted">(isteğe bağlı)</span>
        </label>
        <input id="email" name="email" defaultValue={values.email} type="email" autoComplete="email" aria-invalid={invalid("email")} aria-describedby={describedBy("email")} className={field} />
        {fieldError("email")}
      </div>

      <div>
        <label htmlFor="message" className="font-medium">
          Kısaca projeniz <span className="font-normal text-muted">(isteğe bağlı)</span>
        </label>
        <textarea
          id="message"
          name="message"
          defaultValue={values.message}
          rows={4}
          maxLength={2000}
          placeholder="Örnek: 30 × 60 m depo, 9 m yükseklik, vinç yolu olacak"
          aria-invalid={invalid("message")}
          aria-describedby={describedBy("message")}
          className={field}
        />
        {fieldError("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Web sitesi</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="kvkk" defaultChecked={values.kvkk === "on"} required aria-invalid={invalid("kvkk")} aria-describedby={describedBy("kvkk")} className="mt-1 size-5 shrink-0 accent-primer" />
          <span>
            <Link href="/kvkk" className="underline underline-offset-2 hover:text-primer">
              Aydınlatma metnini
            </Link>{" "}
            okudum, kişisel verilerimin teklif sürecinde işlenmesini onaylıyorum.
          </span>
        </label>
        {fieldError("kvkk")}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark disabled:opacity-60 md:w-auto"
      >
        {pending ? "Gönderiliyor…" : "Teklif talebini gönder"}
      </button>
    </form>
  );
}
