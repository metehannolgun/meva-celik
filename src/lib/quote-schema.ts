import { z } from "zod";
import { STRUCTURE_KEYS } from "@/content/services";

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Lütfen adınızı yazın.").max(100, "Ad çok uzun."),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .pipe(z.string().regex(/^\+?\d{10,15}$/, "Geçerli bir telefon numarası yazın.")),
  email: z
    .string()
    .trim()
    .max(200)
    .refine((v) => v === "" || z.email().safeParse(v).success, "Geçerli bir e-posta adresi yazın."),
  structureType: z.enum(STRUCTURE_KEYS, { error: "Lütfen yapı türünü seçin." }),
  area: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{1,7}$/.test(v), "Alanı yalnızca rakamla yazın."),
  location: z.string().trim().max(120, "Konum çok uzun."),
  message: z.string().trim().max(2000, "Mesaj en fazla 2000 karakter olabilir."),
  kvkk: z.literal("on", { error: "Devam etmek için aydınlatma metnini onaylayın." }),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
