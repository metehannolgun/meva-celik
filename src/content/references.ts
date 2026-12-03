import type { Reference } from "./types";

// Real completed works, as supplied by the company. Leave a field out when it is not known
// (never estimate): the page shows "—" for missing years and skips missing figures.
// TODO(content): confirm the spelling of the client names and fill in the missing years/places.
// Sorted: newest first, undated works last.
export const references: Reference[] = [
  {
    title: "Yusuf Kara İnşaat",
    year: 2026,
    areaM2: 3500,
    steelTons: 298,
  },
  {
    title: "Yusuf Kara İnşaat",
    place: "Gölcük",
    year: 2022,
    areaM2: 3200,
  },
  {
    title: "Robo otomasyon, ikinci bina",
    place: "Gölcük",
    year: 2021,
    steelTons: 128,
  },
  {
    title: "Yusuf Kara İnşaat",
    place: "Gölcük",
    year: 2020,
    areaM2: 9500,
    steelTons: 520,
  },
  {
    title: "Robo otomasyon binası",
    place: "Gölcük",
    year: 2017,
    steelTons: 130,
  },
  {
    title: "Modem Mobilya",
    year: 2012,
    areaM2: 6000,
  },
  {
    title: "Ncity alışveriş merkezi",
    note: "Yangından sonra yeniden yapıldı",
    year: 2011,
    areaM2: 10000,
  },
  {
    title: "Kopuzlar İnşaat",
    place: "Gölcük",
    note: "İki katlı",
    areaM2: 1800,
    steelTons: 345,
  },
  {
    title: "Kullar fabrikası",
    steelTons: 274,
  },
];
