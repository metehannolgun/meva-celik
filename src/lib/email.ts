import "server-only";
import nodemailer from "nodemailer";
import { tr } from "@/i18n/dictionaries/tr";
import type { Locale } from "@/i18n/config";
import type { QuoteInput } from "./quote-schema";

export class EmailNotConfiguredError extends Error {
  constructor() {
    super("SMTP environment variables are not set.");
  }
}

/**
 * Single place that sends quote requests. The transport is plain SMTP, so it works with
 * the company mailbox from the hosting or a transactional service's SMTP relay.
 * Required env: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, QUOTE_TO_EMAIL (see .env.example).
 * The email is always written in Turkish (the company's language); only the site language is noted.
 */
export async function sendQuoteEmail(input: QuoteInput, locale: Locale) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, QUOTE_TO_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !QUOTE_TO_EMAIL) {
    throw new EmailNotConfiguredError();
  }

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const lines = [
    `Ad Soyad: ${input.name}`,
    `Telefon: ${input.phone}`,
    `E-posta: ${input.email || "-"}`,
    `Yapı / hizmet türü: ${tr.services.structures[input.structureType]}`,
    `Yaklaşık alan: ${input.area ? `${input.area} m²` : "-"}`,
    `Konum: ${input.location || "-"}`,
    `Site dili: ${locale}`,
    "",
    input.message || "(mesaj yok)",
  ];

  await transport.sendMail({
    from: process.env.SMTP_FROM ?? SMTP_USER,
    to: QUOTE_TO_EMAIL,
    replyTo: input.email || undefined,
    subject: `Web sitesi teklif talebi: ${input.name}`,
    text: lines.join("\n"),
  });
}
