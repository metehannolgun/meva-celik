"use server";

import { z } from "zod";
import { EmailNotConfiguredError, sendQuoteEmail } from "@/lib/email";
import { quoteSchema } from "@/lib/quote-schema";

export type QuoteFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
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

  const raw = Object.fromEntries(
    ["name", "phone", "email", "structureType", "area", "location", "message", "kvkk"].map((key) => [
      key,
      String(formData.get(key) ?? ""),
    ]),
  );
  const parsed = quoteSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Lütfen işaretli alanları kontrol edin.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values: raw,
    };
  }

  try {
    await sendQuoteEmail(parsed.data);
  } catch (error) {
    console.error("Quote email failed", error instanceof EmailNotConfiguredError ? error.message : error);
    return {
      status: "error",
      message: "Talebiniz şu anda gönderilemedi. Lütfen biraz sonra tekrar deneyin veya bizi arayın.",
      values: raw,
    };
  }

  return { status: "success" };
}
