import { getAllInsights, getInsight, TOPICS } from "@/lib/content";
import { OG_SIZE, siteCard, socialCard } from "@/lib/og";

export const alt = "Article by Yazid Salahudeen Mikail";
export const size = OG_SIZE;
export const contentType = "image/jpeg";

export function generateStaticParams() {
  const posts = getAllInsights();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "none" }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getInsight((await params).slug);
  if (!p) return siteCard();
  const body = p.excerpt.length > 150 ? p.excerpt.slice(0, 147).replace(/\s+\S*$/, "") + "…" : p.excerpt;
  return socialCard({ eyebrow: `${TOPICS[p.topic]} · Yazid Salahudeen Mikail`, title: p.title, body });
}
