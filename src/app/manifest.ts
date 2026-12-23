import type { MetadataRoute } from "next";
import { getSettings } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  const s = getSettings();
  return {
    name: s.name,
    short_name: "Yazid Mikail",
    description: s.core_statement,
    start_url: "/",
    display: "browser",
    background_color: "#F7F3EC",
    theme_color: "#121110",
    icons: [
      { src: "/icon/", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon/", sizes: "180x180", type: "image/png" },
    ],
  };
}
