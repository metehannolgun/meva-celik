// The media of each process step. Titles, texts and alt texts live in the dictionaries (`process`).
export type ProcessVisual =
  | { kind: "drawing" }
  | { kind: "image"; src: string }
  | { kind: "video"; src: string; poster: string };

export const PROCESS_VISUALS: ProcessVisual[] = [
  { kind: "drawing" },
  { kind: "image", src: "/images/imalat.jpg" },
  { kind: "video", src: "/videos/montaj.mp4", poster: "/images/montaj-poster.jpg" },
];
