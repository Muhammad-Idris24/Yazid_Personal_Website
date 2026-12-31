import type { Metadata } from "next";

/** The one public address. Every canonical, sitemap entry, share tag and redirect uses it. */
export const siteUrl = "https://www.yazidsmikail.com";

/**
 * Only the Vercel production deployment may be indexed; previews and local builds never are.
 * Set SITE_INDEXABLE=false on production to take the site out of search engines.
 */
export const isIndexable = process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXABLE !== "false";

/** SHOW_DRAFTS=true renders draft/reviewed records (preview deployments). Always on in `next dev`. */
export const showDrafts =
  process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "true";

/** Base for absolute URLs. Previews use their own address so their share images load. */
export const metadataBase = new URL(
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : siteUrl,
);

export function canonical(path: string): { canonical: string } {
  return { canonical: `${siteUrl}${path}` };
}

/**
 * Copies a page title, description and canonical path into its Open Graph and X (Twitter)
 * tags, so every shared link shows the right headline. Images come from the nearest
 * opengraph-image / twitter-image file.
 */
const SHARE_ALT = "Yazid Salahudeen Mikail – AI and climate consultant, data scientist and facilitator";

/** cardBase: route whose opengraph-image / twitter-image files hold this page’s own card (default: site card). */
export function withSocial(m: Metadata, extra: Record<string, unknown> = {}, cardBase = ""): Metadata {
  const title = typeof m.title === "string" ? m.title : undefined;
  const description = m.description ?? undefined;
  const url = typeof m.alternates?.canonical === "string" ? m.alternates.canonical : undefined;
  return {
    ...m,
    openGraph: {
      type: "website",
      siteName: "Yazid Salahudeen Mikail",
      locale: "en_GB",
      title,
      description,
      ...(url ? { url } : {}),
      // Site-wide card; a route with its own opengraph-image file overrides this.
      images: [{ url: `${cardBase}/opengraph-image/`, width: 1200, height: 630, alt: SHARE_ALT, type: "image/jpeg" }],
      ...extra,
      ...((m.openGraph as object | null) ?? {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: `${cardBase}/twitter-image/`, alt: SHARE_ALT }] },
  } as Metadata;
}
