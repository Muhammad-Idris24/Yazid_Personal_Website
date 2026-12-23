import type { Metadata } from "next";

/**
 * Environment switches. Nothing here is secret.
 *
 * NEXT_PUBLIC_SITE_URL — set ONLY once domain ownership/DNS is confirmed.
 *   When unset, canonical tags are omitted and the whole site is noindex.
 * SITE_INDEXABLE=true — required in addition, on the production deployment only.
 * SHOW_DRAFTS=true — render draft/reviewed records (preview deployments). Always on in `next dev`.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";

export const isIndexable =
  Boolean(siteUrl) &&
  process.env.SITE_INDEXABLE === "true" &&
  (process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production");

export const showDrafts =
  process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "true";

/**
 * Base for absolute URLs in share tags (og:image etc.). Falls back to the Vercel deployment
 * address so link previews work on previews too; canonicals still need NEXT_PUBLIC_SITE_URL.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const metadataBase = new URL(siteUrl || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"));

export function canonical(path: string): { canonical?: string } {
  return siteUrl ? { canonical: path } : {};
}


/**
 * Copies a page title, description and canonical path into its Open Graph and X (Twitter)
 * tags, so every shared link shows the right headline. Images come from the nearest
 * opengraph-image / twitter-image file.
 */
const SHARE_ALT = "Yazid Salahudeen Mikail — data scientist working on applied AI, climate intelligence and public policy";

/** cardBase: route whose opengraph-image / twitter-image files hold this page’s own card (default: site card). */
export function withSocial(m: Metadata, extra: Record<string, unknown> = {}, cardBase = ""): Metadata {
  const title = typeof m.title === "string" ? m.title : undefined;
  const description = m.description ?? undefined;
  const url = siteUrl && typeof m.alternates?.canonical === "string" ? m.alternates.canonical : undefined;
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
