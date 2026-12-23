import { getProject, getProjects } from "@/lib/content";
import { OG_SIZE, siteCard, socialCard } from "@/lib/og";

export const alt = "Case study by Yazid Salahudeen Mikail";
export const size = OG_SIZE;
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) return siteCard();
  return socialCard({ eyebrow: "Case study · Yazid Salahudeen Mikail", title: p.title, body: p.lede, photo: p.photo || undefined });
}
