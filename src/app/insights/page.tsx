import type { Metadata } from "next";
import { Suspense } from "react";
import { formatDate, getAllInsights, getNotebook, TOPICS } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Container, PageHero } from "@/components/ui";
import { FilteredWriting, WritingList, type WritingItem } from "@/components/Writing";

export const metadata: Metadata = withSocial({
  title: "Writing on Leadership, AI, Climate & Society – Yazid Mikail",
  description: "Personal essays and field notes on people, running an organisation, using data well and the lessons I’m still learning in international development.",
  alternates: canonical("/insights/"),
});

export default function Insights() {
  const n = getNotebook();
  const articles: WritingItem[] = getAllInsights().map((p) => ({
    href: `/insights/${p.slug}/`,
    title: p.title,
    teaser: p.excerpt,
    cover: p.cover,
    topic: p.topic,
    date: formatDate(p.date),
    sort: p.pinned ? "9999" : p.date,
  }));
  const linked: WritingItem[] = n.linked.map((x) => ({
    href: x.url,
    title: x.title,
    teaser: x.teaser,
    cover: "",
    topic: x.topic,
    date: x.year,
    sort: `${x.year}-12-31`,
    external: `Read on ${new URL(x.url).hostname.includes("linkedin") ? "LinkedIn" : new URL(x.url).hostname}`,
  }));
  const items = [...articles, ...linked].sort((a, b) => b.sort.localeCompare(a.sort));
  const topics = { ...TOPICS };

  return (
    <>
      <PageHero title="From my notebook" intro={n.intro} />
      <Container className="py-10 sm:py-12">
        <Suspense fallback={<WritingList items={items} topics={topics} />}>
          <FilteredWriting items={items} topics={topics} />
        </Suspense>
      </Container>
    </>
  );
}
