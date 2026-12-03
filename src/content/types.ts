export type StructureType =
  | "fabrika"
  | "depo"
  | "cok-katli"
  | "celik-cati"
  | "vinc"
  | "diger";

// A completed work. Every field except `title` is optional: only supplied facts are shown.
export interface Reference {
  title: string;
  place?: string;
  note?: string;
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
  hours: string;
  isPlaceholder: boolean;
}
