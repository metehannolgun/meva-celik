import type { ReferenceId } from "@/i18n/types";
import type { Reference } from "./types";

// Real completed works, as supplied by the company. Only the figures live here; names, places
// and notes are in the dictionaries (`references.items[id]`), so every language stays in sync.
// Leave a figure out when it is not known (never estimate).
// TODO(content): confirm the spelling of the client names and fill in the missing years/places.
// Sorted: newest first, undated works last.
export const references: Reference[] = [
  { id: "yusuf-kara-2026", year: 2026, areaM2: 3500, steelTons: 298 },
  { id: "yusuf-kara-2022", year: 2022, areaM2: 3200 },
  { id: "robo-2021", year: 2021, steelTons: 128 },
  { id: "yusuf-kara-2020", year: 2020, areaM2: 9500, steelTons: 520 },
  { id: "robo-2017", year: 2017, steelTons: 130 },
  { id: "modem-2012", year: 2012, areaM2: 6000 },
  { id: "ncity-2011", year: 2011, areaM2: 10000 },
  { id: "kopuzlar", areaM2: 1800, steelTons: 345 },
  { id: "kullar", steelTons: 274 },
] satisfies (Reference & { id: ReferenceId })[];

/**
 * Totals for the home page figures. The list holds the main works only (more were built), so every
 * figure is a floor shown with a "+": the work count as it is, tons to the hundred, area to the
 * thousand, both rounded down. They update on their own when the list grows.
 */
export const referenceTotals = {
  works: references.length,
  tons: Math.floor(references.reduce((sum, r) => sum + (r.steelTons ?? 0), 0) / 100) * 100,
  area: Math.floor(references.reduce((sum, r) => sum + (r.areaM2 ?? 0), 0) / 1000) * 1000,
};
