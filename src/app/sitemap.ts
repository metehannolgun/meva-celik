import type { MetadataRoute } from "next";
import { localePath, locales } from "@/i18n/config";
import { SITE_URL } from "@/lib/contact";

const ROUTES = ["/", "/hizmetler", "/referanslar", "/hakkimizda", "/iletisim"];

// One entry per page and language, each listing its translations (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: (typeof locales)[number], route: string) => `${SITE_URL}${localePath(locale, route)}`.replace(/\/$/, "") || SITE_URL;

  const lastModified = new Date();

  return ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: url(locale, route),
      lastModified,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, url(l, route)])) },
      changeFrequency: route === "/" ? ("monthly" as const) : ("yearly" as const),
      priority: route === "/" ? 1 : 0.7,
    })),
  );
}
