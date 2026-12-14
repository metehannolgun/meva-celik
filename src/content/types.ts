import type { ReferenceId } from "@/i18n/types";

export type StructureType =
  | "fabrika"
  | "depo"
  | "cok-katli"
  | "celik-cati"
  | "vinc"
  | "diger";

// A completed work. Only figures live here; wording comes from the dictionaries.
export interface Reference {
  id: ReferenceId;
  year?: number;
  areaM2?: number;
  steelTons?: number;
}

export interface Company {
  name: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  address: string;
  mapsUrl: string;
  geo: { lat: number; lng: number };
  isPlaceholder: boolean;
}
