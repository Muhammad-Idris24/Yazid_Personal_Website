import { createHash } from "node:crypto";
import { enquirySchema, CATEGORIES } from "@/lib/enquiry";
import { getSettings } from "@/lib/content";

/**
 * Enquiry endpoint. Disabled unless BOTH:
 *   - content/settings.json → contact_form_enabled: true (owner switch in Pages CMS), and
 *   - server env CONTACT_DELIVERY=resend with RESEND_API_KEY, CONTACT_FROM (authenticated sender
 *     on a verified domain) and CONTACT_TO (approved, monitored inbox).
 * Success (202) is returned only after the mail provider accepts the message.
 * No personal data is written to logs, URLs or analytics.
 *
 * Rate limiting and duplicate protection below are per server instance (in memory).
 * On Vercel this is best-effort; add a shared store (e.g. Vercel KV/Upstash) before launch if abuse appears.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
const recent = new Map<string, number>();

const hash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 32);

function rateLimited(key: string) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(key, list);
  return list.length > MAX_PER_WINDOW;
}

function json(status: number, body: object) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

async function deliver(e: { name: string; email: string; category: string; organisation: string; message: string }) {
  const { CONTACT_DELIVERY, RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (CONTACT_DELIVERY !== "resend" || !RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    throw new Error("delivery-not-configured");
  }
  const label = CATEGORIES.find((c) => c.value === e.category)?.label ?? e.category;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: e.email, // validated by schema
      subject: `[Website enquiry · ${label}] ${e.name}`.slice(0, 200),
      text: `Name: ${e.name}\nEmail: ${e.email}\nOrganisation: ${e.organisation || "—"}\nCategory: ${label}\n\n${e.message}`,
      html: `<p><b>Name:</b> ${esc(e.name)}<br><b>Email:</b> ${esc(e.email)}<br><b>Organisation:</b> ${esc(e.organisation || "—")}<br><b>Category:</b> ${esc(label)}</p><p style="white-space:pre-wrap">${esc(e.message)}</p>`,
    }),
  });
  if (!res.ok) throw new Error(`provider-${res.status}`);
}

export async function POST(req: Request) {
  if (!getSettings().contact_form_enabled) {
    return json(503, { ok: false, error: "The enquiry form is not open yet." });
  }
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json(415, { ok: false, error: "Unsupported request." });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(hash(ip))) {
    return json(429, { ok: false, error: "Too many messages from this connection. Please try again later." });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json(400, { ok: false, error: "Unsupported request." });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      if (k === "website") return json(202, { ok: true }); // honeypot: silently accept, do not deliver
      fields[k] ??= issue.message;
    }
    return json(422, { ok: false, error: "Please check the highlighted fields.", fields });
  }

  const e = parsed.data;
  const dupKey = hash(`${e.email.toLowerCase()}|${e.message}`);
  const seen = recent.get(dupKey);
  if (seen && Date.now() - seen < WINDOW_MS) {
    return json(202, { ok: true, duplicate: true });
  }

  try {
    await deliver(e);
  } catch (err) {
    // Log the failure class only — never the enquiry contents.
    console.error("contact-delivery-failed", (err as Error).message);
    return json(502, { ok: false, error: "Your message could not be sent. Nothing was delivered; please try again later." });
  }

  recent.set(dupKey, Date.now());
  return json(202, { ok: true });
}
