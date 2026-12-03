import type { StructureType } from "./types";

export type Service = { name: string; text: string; points: string[] };

export const SERVICES_PAGE = {
  title: "Hizmetler",
  intro:
    "Çelik yapının tasarımından sahada kurulumuna kadar bütün aşamalar aynı ekipte ilerler. Her aşamada tek muhatabınız vardır.",
  services: [
    {
      name: "Tasarım",
      text: "Yapının çelik iskeleti, ihtiyacınıza ve arsanıza göre çizilir.",
      points: ["Statik ve uygulama projeleri", "Atölye imalat resimleri", "Malzeme listesi ve metraj"],
    },
    {
      name: "İmalat",
      text: "Parçalar İzmit Sanayi Sitesi’ndeki kendi atölyemizde üretilir.",
      points: ["Kesim, kaynak ve birleşim", "Yüzey hazırlığı ve boya", "Sevkiyat öncesi kontrol"],
    },
    {
      name: "Montaj",
      text: "Hazır parçalar sahaya taşınır ve yerinde kurulur.",
      points: ["Vinçle saha montajı", "İş güvenliği önlemleri", "Teslim öncesi son kontrol"],
    },
  ],
} satisfies { title: string; intro: string; services: Service[] };

export const STRUCTURE_LABELS: Record<StructureType, string> = {
  fabrika: "Fabrika binası",
  depo: "Depo / lojistik yapısı",
  "cok-katli": "Çok katlı çelik yapı",
  "celik-cati": "Çelik çatı",
  vinc: "Vinç kiralama",
  diger: "Diğer",
};

export const STRUCTURE_KEYS = Object.keys(STRUCTURE_LABELS) as [StructureType, ...StructureType[]];

export const CRANE_RENTAL = {
  name: "Vinç kiralama",
  text: "Kendi montaj işlerimizde kullandığımız vinçle, başkalarının işlerine de kiralama hizmeti veriyoruz. Yük, yükseklik ve çalışma yeri için bizi arayın; işinize uygun olup olmadığını birlikte netleştirelim.",
  phone: "+905334201798",
  phoneDisplay: "0 533 420 17 98",
  // TODO(content): add crane capacity/type, service area and pricing terms once the company provides them.
} as const;
