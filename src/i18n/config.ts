export const locales = ["tr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];

/** Served without a URL prefix (`/hizmetler`); the others live under `/en/...` and `/ar/...`. */
export const defaultLocale: Locale = "tr";

export const localeMeta: Record<
  Locale,
  { label: string; dir: "ltr" | "rtl"; ogLocale: string; numberLocale: string }
> = {
  tr: { label: "Türkçe", dir: "ltr", ogLocale: "tr_TR", numberLocale: "tr-TR" },
  en: { label: "English", dir: "ltr", ogLocale: "en_US", numberLocale: "en-US" },
  // `nu-latn` keeps Western digits so phone numbers, areas and years match the rest of the site.
  ar: { label: "العربية", dir: "rtl", ogLocale: "ar_AR", numberLocale: "ar-u-nu-latn" },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefix an internal path (`/iletisim#teklif`) for a locale. Anything else (`#x`, `https://`) is returned as is. */
export function localePath(locale: Locale, href: string): string {
  if (!href.startsWith("/") || locale === defaultLocale) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

/**
 * Split a pathname into its locale and the locale-free path (`/en/hizmetler` → en, `/hizmetler`).
 * The default language is served from `/tr/...` internally, and `usePathname` can report that
 * internal path (also during server rendering), so a `/tr` prefix is stripped too.
 */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) {
    return { locale: first, path: pathname.slice(first.length + 1) || "/" };
  }
  return { locale: defaultLocale, path: pathname };
}
