import type { Locale } from "./config";
import type { Dictionary } from "./types";

// Loaded on demand so each page only bundles the language it renders.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  tr: () => import("./dictionaries/tr").then((m) => m.tr),
  en: () => import("./dictionaries/en").then((m) => m.en),
  ar: () => import("./dictionaries/ar").then((m) => m.ar),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
