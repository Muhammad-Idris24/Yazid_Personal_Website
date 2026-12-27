import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { getAllInsights, getPhoto, getProjects, getSettings } from "@/lib/content";
import { isIndexable, siteUrl } from "@/lib/site";

/** Last edit of the content file(s) behind a page, so search engines see real change dates. */
function modified(...files: string[]): Date {
  const times = files
    .map((f) => path.join(process.cwd(), "content", f))
    .filter((f) => fs.existsSync(f))
    .map((f) => fs.statSync(f).mtime.getTime());
  return new Date(times.length ? Math.max(...times) : Date.now());
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Nothing is listed until the site is launched on its confirmed domain.
  if (!siteUrl || !isIndexable) return [];
  const base = siteUrl;
  const img = (src?: string) => (src ? [`${base}${src}`] : undefined);
  const portrait = img(getSettings().portrait);

  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"], string[]][] = [
    ["", 1, "monthly", ["home.json", "settings.json", "profile.json"]],
    ["services", 0.9, "monthly", ["services.json", "advisory.json"]],
    ["about", 0.9, "monthly", ["about.json", "profile.json"]],
    ["work", 0.9, "monthly", ["projects"]],
    ["expertise", 0.8, "yearly", ["expertise.json"]],
    ["speaking", 0.8, "monthly", ["events"]],
    ["insights", 0.8, "weekly", ["insights"]],
    ["research", 0.7, "monthly", ["research"]],
    ["organisations", 0.6, "yearly", ["organisations"]],
    ["contact", 0.6, "yearly", ["settings.json"]],
    ["privacy", 0.2, "yearly", []],
  ];

  return [
    ...pages.map(([p, priority, changeFrequency, files]) => ({
      url: `${base}/${p ? p + "/" : ""}`,
      lastModified: modified(...files),
      changeFrequency,
      priority,
      ...(p === "" || p === "about" ? { images: portrait } : {}),
    })),
    ...getProjects()
      .filter((p) => p.status === "published")
      .map((p) => ({
        url: `${base}/work/${p.slug}/`,
        lastModified: modified(`projects/${p.slug}.md`),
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
