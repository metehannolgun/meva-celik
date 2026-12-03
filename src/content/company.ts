import type { Company } from "./types";

// phone, whatsapp and email are confirmed by the company.
// address, mapsUrl and hours are still placeholders (hence isPlaceholder: true).
export const company: Company = {
  name: "Meva Çelik",
  phone: "+905326082695",
  phoneDisplay: "0 532 608 26 95",
  whatsapp: "905326082695",
  email: "mevacelikyapi@gmail.com",
  address: "Kocaeli",
  mapsUrl: "https://maps.google.com/?q=Kocaeli",
  hours: "Hafta içi 08.30–18.00",
  isPlaceholder: true,
}
