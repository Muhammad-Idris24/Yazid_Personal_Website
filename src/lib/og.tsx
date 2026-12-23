import "server-only";
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getPhoto, getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/site";

/** Shared 1200×630 social card: dark text panel on the left, portrait on the right. */
export const OG_SIZE = { width: 1200, height: 630 };

const font = (pkg: string, file: string) =>
  fs.readFileSync(path.join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

function photoDataUrl(id: string) {
  const p = getPhoto(id);
  if (!p) return "";
  const buf = fs.readFileSync(path.join(process.cwd(), "public", p.src));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

const INK = "#121110";
const IVORY = "#F7F3EC";
const GOLD = "#C99A45";

export async function socialCard({
  eyebrow,
  title,
  tagline,
  body,
  photo = "portrait-hero",
}: {
  eyebrow: string;
  title: string;
  tagline?: string;
  body?: string;
  photo?: string;
}) {
  const s = getSettings();
  const host = siteUrl ? new URL(siteUrl).hostname.replace(/^www\./, "") : "";
  const long = title.length > 34;
  const limit = long ? 150 : 200;
  if (body && body.length > limit) body = body.slice(0, limit - 1).replace(/\s+\S*$/, "") + "…";

  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: INK }}>
        {/* Portrait — shown as supplied, framed by cropping only */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoDataUrl(photo)}
          alt=""
          width={560}
          height={630}
          style={{ position: "absolute", right: 0, top: 0, width: 560, height: 630, objectFit: "cover", objectPosition: "50% 18%" }}
        />
        {/* Diagonal edge of the text panel */}
        <div style={{ position: "absolute", top: 0, left: 560, width: 160, height: 630, background: INK, transform: "skewX(-9deg)", transformOrigin: "top left" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 640, height: 630, background: INK }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", width: 660, height: "100%", padding: "64px 0 56px 72px" }}>
          <div style={{ width: 34, height: 3, background: GOLD }} />
          <div style={{ marginTop: 22, fontFamily: "Open Sans", fontWeight: 600, fontSize: 15, letterSpacing: 2.5, color: "rgba(247,243,236,0.72)", textTransform: "uppercase" }}>
            {eyebrow}
          </div>
          <div style={{ marginTop: 26, fontFamily: "Source Serif", fontWeight: 500, fontSize: long ? 50 : 62, lineHeight: 1.08, color: IVORY, letterSpacing: -1 }}>
            {title}
          </div>
          {tagline && (
            <div style={{ marginTop: 18, fontFamily: "Open Sans", fontWeight: 600, fontSize: 24, color: GOLD }}>{tagline}</div>
          )}
          {body && (
            <div style={{ marginTop: 22, fontFamily: "Open Sans", fontSize: 21, lineHeight: 1.45, color: "rgba(247,243,236,0.82)", maxWidth: 520 }}>
              {body}
            </div>
          )}
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ width: 420, height: 1, background: "rgba(247,243,236,0.22)" }} />
            <div style={{ marginTop: 16, display: "flex", gap: 22, fontFamily: "Open Sans", fontWeight: 600, fontSize: 13, letterSpacing: 2, color: "rgba(247,243,236,0.7)" }}>
              <span>APPLIED AI</span>
              <span>CLIMATE INTELLIGENCE</span>
              <span>PUBLIC POLICY</span>
            </div>
            <div style={{ marginTop: 14, fontFamily: "Open Sans", fontSize: 15, color: "rgba(247,243,236,0.6)" }}>{host || s.name}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Source Serif", data: font("source-serif-4", "source-serif-4-latin-500-normal.woff"), weight: 500, style: "normal" },
        { name: "Open Sans", data: font("open-sans", "open-sans-latin-400-normal.woff"), weight: 400, style: "normal" },
        { name: "Open Sans", data: font("open-sans", "open-sans-latin-600-normal.woff"), weight: 600, style: "normal" },
        // Yoruba and other West African names (e.g. AyéMọlẹ) need the extended glyph sets.
        ...(["latin-ext", "vietnamese"] as const).flatMap((sub) => [
          { name: "Source Serif", data: font("source-serif-4", `source-serif-4-${sub}-500-normal.woff`), weight: 500 as const, style: "normal" as const },
          { name: "Open Sans", data: font("open-sans", `open-sans-${sub}-400-normal.woff`), weight: 400 as const, style: "normal" as const },
          { name: "Open Sans", data: font("open-sans", `open-sans-${sub}-600-normal.woff`), weight: 600 as const, style: "normal" as const },
        ]),
      ],
    },
  );
  // JPEG keeps the card well under WhatsApp's ~600 KB preview limit (PNG of a photo is far larger).
  const jpg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" } });
}

/** The site-wide card used by every page that has no card of its own. */
export function siteCard() {
  const s = getSettings();
  return socialCard({
    eyebrow: "Data scientist · AI for good · Policy innovation",
    title: s.name,
    tagline: "Applied AI. Climate intelligence. Policy.",
    body: s.core_statement,
  });
}
