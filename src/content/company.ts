import type { Company } from "./types";

// phone, whatsapp and email are confirmed by the company.
// address and mapsUrl are still placeholders (hence isPlaceholder: true).
// Working hours are wording, so they live in the dictionaries (`hours`) — also unconfirmed.
export const company: Company = {
  name: "Meva Çelik",
  phone: "+905326082695",
  phoneDisplay: "0 532 608 26 95",
  whatsapp: "905326082695",
  email: "mevacelikyapi@gmail.com",
  address: "Kocaeli",
  mapsUrl: "https://maps.google.com/?q=Kocaeli",
  isPlaceholder: true,
}
