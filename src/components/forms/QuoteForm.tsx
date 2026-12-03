"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitQuote, type QuoteFormState } from "@/app/iletisim/actions";
import { STRUCTURE_KEYS, STRUCTURE_LABELS } from "@/content/services";

const initialState: QuoteFormState = { status: "idle" };

const field =
  "mt-2 w-full rounded-xl border border-hairline bg-white px-4 py-3 text-base text-steel placeholder:text-galvanized focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primer aria-[invalid=true]:border-primer";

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

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state.status === "error" && (
        <p role="alert" className="rounded-xl bg-primer/10 px-4 py-3 text-primer-dark">
          {state.message}
        </p>
      )}

      <div>
        <label htmlFor="name" className="font-medium">
          Ad soyad
        </label>
        <input id="name" name="name" defaultValue={values.name} autoComplete="name" required aria-invalid={invalid("name")} aria-describedby={err("name") ? "name-err" : undefined} className={field} />
        {err("name") && <p id="name-err" className="mt-1 text-sm text-primer-dark">{err("name")}</p>}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className="font-medium">
            Telefon
          </label>
          <input id="phone" name="phone" defaultValue={values.phone} type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={invalid("phone")} aria-describedby={err("phone") ? "phone-err" : undefined} className={field} />
          {err("phone") && <p id="phone-err" className="mt-1 text-sm text-primer-dark">{err("phone")}</p>}
        </div>
        <div>
          <label htmlFor="email" className="font-medium">
            E-posta <span className="font-normal text-muted">(isteğe bağlı)</span>
          </label>
          <input id="email" name="email" defaultValue={values.email} type="email" autoComplete="email" aria-invalid={invalid("email")} aria-describedby={err("email") ? "email-err" : undefined} className={field} />
          {err("email") && <p id="email-err" className="mt-1 text-sm text-primer-dark">{err("email")}</p>}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="structureType" className="font-medium">
            Yapı / hizmet türü
          </label>
          <select key={values.structureType ?? "none"} id="structureType" name="structureType" required defaultValue={values.structureType ?? ""} aria-invalid={invalid("structureType")} aria-describedby={err("structureType") ? "type-err" : undefined} className={field}>
            <option value="" disabled>
              Seçin
            </option>
            {STRUCTURE_KEYS.map((key) => (
              <option key={key} value={key}>
                {STRUCTURE_LABELS[key]}
              </option>
            ))}
          </select>
          {err("structureType") && <p id="type-err" className="mt-1 text-sm text-primer-dark">{err("structureType")}</p>}
        </div>
        <div>
          <label htmlFor="location" className="font-medium">
            Proje konumu <span className="font-normal text-muted">(isteğe bağlı)</span>
          </label>
          <input id="location" name="location" defaultValue={values.location} placeholder="İl / ilçe" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="font-medium">
          Projeniz hakkında <span className="font-normal text-muted">(isteğe bağlı)</span>
        </label>
        <textarea id="message" name="message" defaultValue={values.message} rows={5} maxLength={2000} placeholder="Yaklaşık alan, açıklık, kat sayısı, istenen teslim tarihi…" aria-invalid={invalid("message")} className={field} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Web sitesi</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="kvkk" defaultChecked={values.kvkk === "on"} required aria-invalid={invalid("kvkk")} className="mt-1 size-5 accent-primer" />
          <span>
            <Link href="/kvkk" className="underline underline-offset-2 hover:text-primer">
              Aydınlatma metnini
            </Link>{" "}
            okudum, kişisel verilerimin teklif sürecinde işlenmesini onaylıyorum.
          </span>
        </label>
        {err("kvkk") && <p className="mt-1 text-sm text-primer-dark">{err("kvkk")}</p>}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark disabled:opacity-60 md:w-auto"
      >
        {pending ? "Gönderiliyor…" : "Teklif iste"}
      </button>
    </form>
  );
}
