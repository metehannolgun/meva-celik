import type { Company } from "./types";

// phone, whatsapp and email are confirmed by the company.
// address, mapsUrl and geo are the real shop location (given by the developer, 2026-12-14).
// Working hours are wording, so they live in the dictionaries (`hours`) — also unconfirmed.
export const company: Company = {
  name: "Meva Çelik",
  phone: "+905326082695",
  phoneDisplay: "0 532 608 26 95",
  whatsapp: "905326082695",
  email: "mevacelikyapi@gmail.com",
  address: "Sanayi Mah. İzmit Sanayi Sitesi 13. Cadde 311. Blok No: 311 İç Kapı No: 119, İzmit/Kocaeli",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=40.7448044,29.9537506",
  geo: { lat: 40.7448044, lng: 29.9537506 },
  isPlaceholder: false,
}
