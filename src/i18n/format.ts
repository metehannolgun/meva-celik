import { defaultLocale, localeMeta, locales, localePath, type Locale } from "./config";

/** Fill `{placeholders}` in a dictionary string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(localeMeta[locale].numberLocale).format(value);
}

/** `alternates` metadata: canonical URL plus hreflang links for every language. */
export function alternatesFor(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
      "x-default": localePath(defaultLocale, path),
    },
  };
}
