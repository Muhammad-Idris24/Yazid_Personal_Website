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
      // A retired duplicate sends both its addresses to the version that was kept.
      const target = data.redirect_to || data.slug;
      const published = data.status === "published" || Boolean(data.redirect_to);
      const moved = data.redirect_to
        ? [{ source: `/insights/${data.slug}`, destination: `/insights/${target}/`, permanent: true }]
        : [];
      if (!data.legacy || !data.legacy_url) return moved;
      const oldPath = new URL(data.legacy_url).pathname; // e.g. /some-old-slug/
      return [
        ...moved,
        {
          source: oldPath.replace(/\/$/, ""),
          destination: published ? `/insights/${target}/` : "/insights/",
          permanent: published,
        },
      ];
    });
}

/**
 * Any other production address (bare domain, *.vercel.app) → the same path on www.
 * Vercel already sends the bare domain to www; keep www as the primary domain there,
 * because reversing it would loop with this rule. Previews are left alone.
 */
const PRIMARY = "https://www.yazidsmikail.com";
function primaryDomainRedirects() {
  if (process.env.VERCEL_ENV !== "production") return [];
  return ["yazidsmikail\\.com", ".+\\.vercel\\.app"].flatMap((value) => [
    { source: "/", has: [{ type: "host" as const, value }], destination: `${PRIMARY}/`, permanent: true },
    // Files (robots.txt, images) keep their exact path; pages get the trailing slash here to save a second hop.
    { source: "/:path(.*\\.[^/]+)", has: [{ type: "host" as const, value }], destination: `${PRIMARY}/:path`, permanent: true },
    { source: "/:path(.*[^/])", has: [{ type: "host" as const, value }], destination: `${PRIMARY}/:path/`, permanent: true },
  ]);
}

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { qualities: [75, 85] },
  // The view count checks the article exists, so it needs the articles at run time.
  outputFileTracingIncludes: { "/api/views/*": ["./content/insights/**/*"] },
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
      ...primaryDomainRedirects(),
      { source: "/service", destination: "/services/", permanent: true },
      { source: "/advisory", destination: "/services/", permanent: true },
      { source: "/expertise", destination: "/services/", permanent: true },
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
