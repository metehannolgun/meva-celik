export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** WhatsApp click-to-chat link; `number` is digits only with country code. */
export function whatsappHref(number: string) {
  return `https://wa.me/${number}`;
}
