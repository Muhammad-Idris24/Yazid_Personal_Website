import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

/** Monogram icon in the site palette (no logo has been supplied). */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  const serif = fs.readFileSync(path.join(process.cwd(), "node_modules/@fontsource/source-serif-4/files/source-serif-4-latin-600-normal.woff"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121110", borderRadius: 0, color: "#C99A45", fontFamily: "Serif", fontSize: 78, fontWeight: 600, letterSpacing: -1 }}>
        YM
      </div>
    ),
    { ...size, fonts: [{ name: "Serif", data: serif, weight: 600, style: "normal" }] },
  );
}
