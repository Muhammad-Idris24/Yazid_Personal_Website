import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllInsights, getInsight, getProjects, getSettings, TOPICS } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { canonical, showDrafts, siteUrl, withSocial, metadataBase } from "@/lib/site";
import { AboutTheAuthor, ArticleByline } from "@/components/Author";
import { ViewCount } from "@/components/ViewCount";
import { Arrow, Button, Container, JsonLd } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getAllInsights();
  // Static export of a dynamic route needs at least one param; the placeholder renders a 404.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const p = getInsight((await params).slug);
  if (!p) return {};
  return withSocial({
    title: `${p.title} – Yazid Mikail`,
    description: p.excerpt,
    alternates: canonical(`/insights/${p.slug}/`),
    openGraph: { type: "article", publishedTime: p.date, authors: p.author.split(" and ") },
    robots: p.status === "published" && !showDrafts ? undefined : { index: false, follow: false },
  }, {}, `/insights/${p.slug}`);
}

export default async function Article({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const p = getInsight(slug);
  if (!p) notFound();
  const s = getSettings();
  const byYazid = p.author.split(" and ").some((name) => name.startsWith("Yazid "));
  const related = getProjects().find((x) => x.slug === p.related_case);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          datePublished: p.date,
          dateModified: p.date,
          author: p.author.split(" and ").map((name) => (name.startsWith("Yazid ") ? { "@type": "Person", "@id": `${metadataBase.origin}/#person`, name, url: siteUrl } : { "@type": "Person", name })),
          publisher: { "@type": "Person", "@id": `${metadataBase.origin}/#person`, name: s.name },
          description: p.excerpt,
          inLanguage: "en-GB",
          image: new URL(`/insights/${p.slug}/opengraph-image/`, metadataBase).toString(),
          mainEntityOfPage: `${siteUrl}/insights/${p.slug}/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Insights", item: `${siteUrl}/insights/` },
            { "@type": "ListItem", position: 3, name: p.title },
          ],
        }}
      />
      <header className="border-b border-line">
        <Container className="pt-10 pb-14 sm:pt-14">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/70">
            <Link href="/insights/" className="hover:text-accent">Insights</Link> <span aria-hidden>/</span> <Link href={`/insights/?topic=${p.topic}`} className="hover:text-accent">{TOPICS[p.topic]}</Link>
          </nav>
          <h1 className="mt-4 max-w-5xl text-3xl font-medium sm:text-4xl lg:text-5xl">{p.title}</h1>
          <ArticleByline author={p.author} photo={byYazid}>
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            <ViewCount slug={p.slug} />
          </ArticleByline>
        </Container>
      </header>

      <Container className="grid gap-10 py-10 lg:grid-cols-[1fr_2.2fr] lg:gap-12">
        <aside className="space-y-6 text-sm lg:sticky lg:top-24 lg:self-start">
          <dl className="space-y-4">
            <div><dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/70">Author</dt><dd className="mt-1 font-serif text-lg">{p.author}</dd></div>
            <div><dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/70">Published</dt><dd className="mt-1"><time dateTime={p.date}>{formatDate(p.date)}</time></dd></div>
            <div><dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/70">Topic</dt><dd className="mt-1">{TOPICS[p.topic]}</dd></div>
          </dl>
          <Link href="/insights/" className="inline-flex items-center gap-2 font-semibold text-accent hover:text-clay">All insights <Arrow /></Link>
        </aside>
        <div className="min-w-0">
        {p.legacy && (
          <p className="mb-8 border-l-4 border-gold bg-white/60 p-4 text-sm text-ink/85">
            First published on the previous website on {formatDate(p.date)}. Text preserved as originally written
            {p.legacy_media_removed > 0 && !p.cover ? "; original images are not shown here." : "."}
          </p>
        )}
        {p.cover && (
          <figure className="mb-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-stone"><Image src={p.cover} alt={p.cover_alt} fill priority sizes="(min-width: 1024px) 48rem, 100vw" className="object-cover" /></div>
            {p.cover_credit && <figcaption className="mt-2 text-sm text-ink/70">{p.cover_credit}</figcaption>}
          </figure>
        )}
        <div className="prose-article max-w-[78ch] lg:text-[1.125rem]" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body) }} />

        <footer className="mt-10 space-y-8 border-t border-line pt-10">
          {byYazid && <AboutTheAuthor />}
          <div className="flex flex-wrap gap-3">
            {related && (
              <Button href={`/work/${related.slug}/`}>
                Explore {related.card_title || related.title} <Arrow />
              </Button>
            )}
            <Button href="/contact/" variant="outline">
              {related ? "Discuss an advisory review" : `Contact ${s.short_name}`}
            </Button>
          </div>
        </footer>
        </div>
      </Container>
    </article>
  );
}
