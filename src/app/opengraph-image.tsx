import { getSettings } from "@/lib/content";
import { OG_SIZE, siteCard } from "@/lib/og";

export const alt = `${getSettings().name} – AI and climate consultant, data scientist and facilitator`;
export const size = OG_SIZE;
export const contentType = "image/jpeg";

export default function Image() {
  return siteCard();
}
