"use server";

import { headers } from "next/headers";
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

// shortcut: in-memory per-instance limit, resets on restart and is not shared across instances; use a shared store (Redis/Upstash) if the site runs on several servers.
const RATE_WINDOW_MS = 1000 * 60 * 10;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [key, times] of hits) if (now - times[times.length - 1] > RATE_WINDOW_MS) hits.delete(key);
  return recent.length > RATE_MAX;
}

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

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: t.sendFail, sendFailed: true, values: raw };
  }

  try {
    await sendQuoteEmail(parsed.data, locale);
  } catch (error) {
    console.error("Quote email failed", error instanceof EmailNotConfiguredError ? error.message : error);
    return { status: "error", message: t.sendFail, sendFailed: true, values: raw };
  }

  return { status: "success" };
}
