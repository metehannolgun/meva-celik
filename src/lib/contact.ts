// Canonical origin for metadata, sitemap and hreflang. Set NEXT_PUBLIC_SITE_URL to the real domain;
// until then fall back to the Vercel deployment host so canonicals never point at localhost in production.
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

/** WhatsApp click-to-chat link; `number` is digits only with country code. */
export function whatsappHref(number: string) {
  return `https://wa.me/${number}`;
}
