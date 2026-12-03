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
