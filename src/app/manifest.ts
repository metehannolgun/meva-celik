import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Meva Çelik",
    short_name: "Meva Çelik",
    description: "Çelik konstrüksiyon tasarım, imalat, montaj ve vinç kiralama.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1b1f23",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
