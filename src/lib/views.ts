import "server-only";

/**
 * Views per article, kept in Upstash Redis as one plain number each. Nothing about the visitor is stored.
 * The address and token are set by the Upstash integration in Vercel, under either pair of names.
 */
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

/** Live views are "views:<slug>". Local testing and previews keep their own number, e.g. "views:local:<slug>". */
const env = process.env.VERCEL_ENV || "local";
const prefix = env === "production" ? "views" : `views:${env}`;

/** Returns the article's views, after adding one if asked. Null when there is no database. */
export async function articleViews(slug: string, { add = false } = {}): Promise<number | null> {
  if (!url || !token) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([add ? "INCR" : "GET", `${prefix}:${slug}`]),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });
  if (!res.ok) throw new Error(`Upstash answered ${res.status}`);
  const { result } = (await res.json()) as { result: number | string | null };
  return Number(result ?? 0);
}
