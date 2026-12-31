import type { MetadataRoute } from "next";
import { getAllInsights, getPhoto, getProjects, getSettings } from "@/lib/content";
import { isIndexable, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return [];
  const base = siteUrl;
  const img = (src?: string) => (src ? [`${base}${src}`] : undefined);
  const portrait = img(getSettings().portrait);

  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "monthly"],
    ["services", 0.9, "monthly"],
    ["about", 0.9, "monthly"],
    ["work", 0.9, "monthly"],
    ["expertise", 0.8, "yearly"],
    ["speaking", 0.8, "monthly"],
    ["insights", 0.8, "weekly"],
    ["research", 0.7, "monthly"],
    ["organisations", 0.6, "yearly"],
    ["contact", 0.6, "yearly"],
    ["privacy", 0.2, "yearly"],
  ];

  // lastModified only where a real date exists: file times are reset by every deployment.
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({
      url: `${base}/${p ? p + "/" : ""}`,
      changeFrequency,
      priority,
      ...(p === "" || p === "about" ? { images: portrait } : {}),
    })),
    ...getProjects()
      .filter((p) => p.status === "published")
      .map((p) => ({
        url: `${base}/work/${p.slug}/`,
        changeFrequency: "yearly" as const,
        priority: 0.8,
        images: img(getPhoto(p.photo || undefined)?.src),
      })),
    ...getAllInsights()
      .filter((p) => p.status === "published")
      .map((p) => ({
        url: `${base}/insights/${p.slug}/`,
        lastModified: new Date(p.date),
        changeFrequency: "yearly" as const,
        priority: 0.7,
      })),
  ];
}
