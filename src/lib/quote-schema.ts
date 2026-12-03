import { z } from "zod";
import { STRUCTURE_KEYS } from "@/content/services";
import type { Dictionary } from "@/i18n/types";

/** Built per request so the validation messages come back in the visitor's language. */
export function createQuoteSchema(e: Dictionary["form"]["errors"]) {
  return z.object({
    name: z.string().trim().min(2, e.nameRequired).max(100, e.nameLong),
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/[\s()-]/g, ""))
      .pipe(z.string().regex(/^\+?\d{10,15}$/, e.phoneInvalid)),
    email: z
      .string()
      .trim()
      .max(200)
      .refine((v) => v === "" || z.email().safeParse(v).success, e.emailInvalid),
    structureType: z.enum(STRUCTURE_KEYS, { error: e.structureRequired }),
    area: z
      .string()
      .trim()
      .refine((v) => v === "" || /^\d{1,7}$/.test(v), e.areaDigits),
    location: z.string().trim().max(120, e.locationLong),
    message: z.string().trim().max(2000, e.messageLong),
    kvkk: z.literal("on", { error: e.kvkkRequired }),
  });
}

export type QuoteInput = z.infer<ReturnType<typeof createQuoteSchema>>;
