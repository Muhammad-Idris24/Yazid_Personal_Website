import { userAgent, type NextRequest } from "next/server";
import { getInsight } from "@/lib/content";
import { articleViews } from "@/lib/views";

type Context = RouteContext<"/api/views/[slug]">;

/** Crawlers and link previews beyond the ones Next.js knows. Cubot is a phone maker, not a bot. */
const OTHER_BOTS = /(?<!cu)bot\b|crawler|spider|headless|lighthouse|preview/i;

/** The current number, for a browser that has already been counted. */
export async function GET(_request: NextRequest, ctx: Context) {
  return respond(ctx, false);
}

/** Adds one view. The article page sends this once per browser. */
export async function POST(request: NextRequest, ctx: Context) {
  const { isBot, ua } = userAgent(request);
  const fromThisSite = (request.headers.get("sec-fetch-site") ?? "same-origin") === "same-origin";
  return respond(ctx, Boolean(ua) && !isBot && !OTHER_BOTS.test(ua) && fromThisSite);
}

async function respond(ctx: Context, add: boolean) {
  const { slug } = await ctx.params;
  const headers = { "Cache-Control": "no-store" };
  if (!getInsight(slug)) return Response.json({ views: null }, { status: 404, headers });
  try {
    const views = await articleViews(slug, { add });
    return Response.json({ views }, { status: views === null ? 503 : 200, headers });
  } catch (error) {
    console.error("View count unavailable:", error instanceof Error ? error.message : error);
    return Response.json({ views: null }, { status: 503, headers });
  }
}
