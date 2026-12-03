export const SITE_NAME = "MEVA ÇELİK";

// Hrefs are locale-free; link text comes from the dictionary (`nav.items[key]`).
export const NAV_ITEMS = [
  { key: "services", href: "/hizmetler" },
  { key: "references", href: "/referanslar" },
  { key: "about", href: "/hakkimizda" },
  { key: "contact", href: "/iletisim" },
] as const;

export const QUOTE_HREF = "/iletisim#teklif";
