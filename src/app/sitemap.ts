import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { SITE_URL } from "@/lib/contact";

const ROUTES = ["", "/hizmetler", "/projeler", "/hakkimizda", "/iletisim"];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...ROUTES, ...projects.map((p) => `/projeler/${p.slug}`)];
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
