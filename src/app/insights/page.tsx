import type { Metadata } from "next";
import Image from "next/image";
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
          <Link href={`/insights/${p.slug}/`} className="group grid grid-cols-[6.5rem_1fr] gap-4 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-stone ring-1 ring-ink/5">
              {p.cover ? (
                <Image src={p.cover} alt="" fill sizes="(min-width: 640px) 11rem, 6.5rem" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              ) : (
                <span aria-hidden className="grid h-full place-items-center font-serif text-2xl text-ink/30">YSM</span>
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink/65">
                <time dateTime={p.date}>{formatDate(p.date)}</time>
                <span className="text-accent"> · {TOPICS[p.topic]}</span>
              </span>
              <span className="mt-1.5 block font-serif text-lg leading-snug font-medium group-hover:text-accent">{p.title}</span>
              <span className="mt-1.5 line-clamp-2 block text-sm text-ink/80 max-sm:hidden">{p.excerpt}</span>
            </span>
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
      <Container className="space-y-14 py-14">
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
