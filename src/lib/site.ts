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

export const metadataBase = new URL(siteUrl || "http://localhost:3000");

export function canonical(path: string): { canonical?: string } {
  return siteUrl ? { canonical: path } : {};
}
