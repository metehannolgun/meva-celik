import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/contact";

const ROUTES = ["", "/hizmetler", "/referanslar", "/hakkimizda", "/iletisim"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
