import type { MetadataRoute } from "next";
import { navLinks, site } from "@/config/site";
import { allRoles } from "@/content/careers";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navLinks.map((l) => ({
    url: `${site.url}${l.href === "/" ? "" : l.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: l.href === "/" ? 1 : 0.7,
  }));
  const roles = allRoles.map((r) => ({
    url: `${site.url}/careers/${r.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));
  return [...pages, ...roles];
}
