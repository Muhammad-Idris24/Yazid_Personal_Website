import { getSettings } from "@/lib/content";
import { OG_SIZE, siteCard } from "@/lib/og";

export const alt = `${getSettings().name} — data scientist working on applied AI, climate intelligence and public policy`;
export const size = OG_SIZE;
export const contentType = "image/jpeg";

export default function Image() {
  return siteCard();
}
