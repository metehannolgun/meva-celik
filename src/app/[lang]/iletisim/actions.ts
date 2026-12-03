"use server";

import { z } from "zod";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { EmailNotConfiguredError, sendQuoteEmail } from "@/lib/email";
import { createQuoteSchema } from "@/lib/quote-schema";

export type QuoteFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      /** The request was valid but could not be delivered: the form offers phone/WhatsApp instead. */
      sendFailed?: boolean;
      fieldErrors?: Record<string, string[] | undefined>;
      /** Echoed back so the form keeps what the user typed (React resets uncontrolled fields). */
      values?: Record<string, string>;
    };

const MIN_FILL_MS = 3000;
const MAX_FILL_MS = 1000 * 60 * 60 * 6;

export async function submitQuote(
  _prev: QuoteFormState,
  formData: FormData,
): Promise<QuoteFormState> {
  // Spam checks: a filled honeypot or an implausibly fast/stale submit looks like a bot.
  // Pretend success so bots get no signal.
  const honeypot = String(formData.get("website") ?? "");
  const startedAt = Number(formData.get("startedAt"));
  const elapsed = Date.now() - startedAt;
  if (honeypot !== "" || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return { status: "success" };
  }

  // The language comes from the client, so only accept known values.
  const lang = String(formData.get("lang") ?? "");
  const locale = hasLocale(lang) ? lang : defaultLocale;
  const t = (await getDictionary(locale)).form;

  const raw = Object.fromEntries(
    ["name", "phone", "email", "structureType", "area", "location", "message", "kvkk"].map((key) => [
      key,
      String(formData.get(key) ?? ""),
    ]),
  );
  const parsed = createQuoteSchema(t.errors).safeParse(raw);

  if (!parsed.success) {
    return {
      status: "error",
      message: t.fix,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values: raw,
    };
  }

  try {
    await sendQuoteEmail(parsed.data, locale);
  } catch (error) {
    console.error("Quote email failed", error instanceof EmailNotConfiguredError ? error.message : error);
    return { status: "error", message: t.sendFail, sendFailed: true, values: raw };
  }

  return { status: "success" };
}
