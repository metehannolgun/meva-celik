import type { StructureType } from "./types";

// Labels live in the dictionaries (`services.structures`); this is only the list and its order.
export const STRUCTURE_KEYS = [
  "fabrika",
  "depo",
  "cok-katli",
  "celik-cati",
  "vinc",
  "diger",
] as const satisfies readonly StructureType[];

export const CRANE_RENTAL = {
  phone: "+905334201798",
  phoneDisplay: "0 533 420 17 98",
  // TODO(content): add crane capacity/type, service area and pricing terms once the company provides them.
} as const;
