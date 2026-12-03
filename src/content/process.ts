export type ProcessVisual =
  | { kind: "drawing" }
  | { kind: "image"; src: string; alt: string }
  | {
      kind: "video";
      src: string;
      poster: string;
      alt: string;
      playLabel: string;
    };

export type ProcessStep = {
  name: string;
  text: string;
  visual: ProcessVisual;
};

export const PROCESS = {
  title: "Tek muhatap, üç aşama",
  intro: "Tasarım, imalat ve montaj aynı ekipte ilerler.",
  steps: [
    {
      name: "Tasarım",
      text: "Yapının iskeleti ihtiyacınıza göre çizilir.",
      visual: { kind: "drawing" },
    },
    {
      name: "İmalat",
      text: "Parçalar İzmit Sanayi Sitesi’ndeki atölyemizde üretilir.",
      visual: {
        kind: "image",
        src: "/images/imalat.jpg",
        alt: "Atölye zemininde üretimi süren çelik I profiller",
      },
    },
    {
      name: "Montaj",
      text: "Hazır parçalar sahaya taşınır ve yerinde kurulur.",
      visual: {
        kind: "video",
        src: "/videos/montaj.mp4",
        poster: "/images/montaj-poster.jpg",
        alt: "Vinçle yerine yerleştirilen galvanizli çelik kiriş ve güvenlik kemerli montaj işçisi",
        playLabel: "Montaj videosunu oynat",
      },
    },
  ],
} satisfies { title: string; intro: string; steps: ProcessStep[] };
