import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllInsights, TOPICS, type Insight } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Container, PageHero } from "@/components/ui";

export const metadata: Metadata = withSocial({
  title: "Writing on AI, Climate and Public Policy — Yazid Mikail",
  description: "Essays and field notes on AI in practice, climate intelligence, data and public policy, and building institutions.",
  alternates: canonical("/insights/"),
});

function List({ items }: { items: Insight[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((p) => (
        <li key={p.slug}>
          <Link href={`/insights/${p.slug}/`} className="group grid gap-3 py-8 md:grid-cols-[10rem_1fr_auto] md:items-baseline">
            <span className="text-sm font-semibold uppercase tracking-wider text-ink/70">
              <time dateTime={p.date}>{formatDate(p.date)}</time>
            </span>
            <span>
              <span className="block font-serif text-xl font-medium group-hover:text-accent">{p.title}</span>
              <span className="mt-2 block text-ink/80">{p.excerpt}</span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">{TOPICS[p.topic]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Insights() {
  const posts = getAllInsights();
  const current = posts.filter((p) => !p.legacy);
  const archive = posts.filter((p) => p.legacy);
  const topics = Object.entries(TOPICS);


  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="From my notebook"
        intro="Writing on AI in practice, climate intelligence, data and public policy, and building institutions."
      >
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Topics">
          {topics.map(([k, v]) => (
            <li key={k} className="rounded-full border border-ink/15 bg-white/60 px-3 py-1.5 text-xs font-semibold text-ink/80">{v}</li>
          ))}
        </ul>
      </PageHero>
      <Container className="space-y-20 py-20">
        {posts.length === 0 && (
          <div className="max-w-2xl">
            <p className="text-base">Essays are being prepared and will appear here once they are published.</p>
            <Link href="/contact/" className="mt-4 inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-accent">
              Get in touch <Arrow />
            </Link>
          </div>
        )}
        {current.length > 0 && (
          <section aria-labelledby="latest">
            <h2 id="latest" className="mb-6 text-2xl font-medium">Latest</h2>
            <List items={current} />
          </section>
        )}
        {archive.length > 0 && (
          <section aria-labelledby="archive">
            <h2 id="archive" className="text-2xl font-medium">Archive</h2>
            <p className="mt-2 mb-6 max-w-2xl text-ink/80">Earlier writing from the previous website, with original dates and bylines.</p>
            <List items={archive} />
          </section>
        )}
      </Container>
    </>
  );
}
