import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Legacy WordPress URLs → new routes, one hop each.
 * A migrated post redirects permanently to its article only once it is published;
 * until then it redirects temporarily to the Insights archive (never to the homepage).
 */
function legacyPostRedirects() {
  const dir = path.join(process.cwd(), "content", "insights");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .flatMap((f) => {
      const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      if (!data.legacy || !data.legacy_url) return [];
      const oldPath = new URL(data.legacy_url).pathname; // e.g. /some-old-slug/
      const published = data.status === "published";
      return [
        {
          source: oldPath.replace(/\/$/, ""),
          destination: published ? `/insights/${data.slug}/` : "/insights/",
          permanent: published,
        },
      ];
    });
}

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { qualities: [75, 85] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/service", destination: "/services/", permanent: true },
      { source: "/advisory", destination: "/services/", permanent: true },
      { source: "/now", destination: "/about/#milestones", permanent: true },
      { source: "/latest-news", destination: "/insights/", permanent: true },
      { source: "/latest-news/page/:n", destination: "/insights/", permanent: true },
      { source: "/author/yazid", destination: "/about/", permanent: true },
      ...legacyPostRedirects(),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
