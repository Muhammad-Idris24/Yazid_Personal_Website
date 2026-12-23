import type { MetadataRoute } from "next";
import { getAllInsights, getProjects } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const base = siteUrl;
  const pages = ["", "about", "expertise", "advisory", "organisations", "work", "research", "speaking", "insights", "contact", "privacy"];
  return [
    ...pages.map((p) => ({ url: `${base}/${p ? p + "/" : ""}` })),
    ...getProjects()
      .filter((p) => p.status === "published")
      .map((p) => ({ url: `${base}/work/${p.slug}/` })),
    ...getAllInsights()
      .filter((p) => p.status === "published")
      .map((p) => ({ url: `${base}/insights/${p.slug}/`, lastModified: p.date })),
  ];
}
