import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllInsights, getProject, getProjects, getPhoto } from "@/lib/content";
import { canonical, showDrafts, withSocial, metadataBase } from "@/lib/site";
import { Arrow, Button, Container, Eyebrow, Paras, Tag, JsonLd } from "@/components/ui";
import { contactFor, type Category } from "@/lib/enquiry";
import { Photo } from "@/components/Photo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return withSocial({
    title: `${p.title} — Yazid Mikail`,
    description: p.card_summary || p.lede,
    alternates: canonical(`/work/${p.slug}/`),
    robots: p.status === "published" && !showDrafts ? undefined : { index: false, follow: false },
  }, {}, `/work/${p.slug}`);
}

const ENQUIRY_LABEL: Record<string, string> = {
  advisory: "Discuss an advisory review",
  facilitation: "Plan a stakeholder workshop",
  research: "Discuss a research collaboration",
  partnership: "Discuss a partnership",
  speaking: "Invite me to speak",
};

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const projects = getProjects();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const insight = getAllInsights().find((i) => i.related_case === p.slug);

  const sections: { id: string; title: string; text: string }[] = [
    { id: "context", title: "Context", text: p.context },
    { id: "role", title: "My role", text: p.role_detail },
    { id: "team", title: "Team contribution", text: p.team_contribution },
    { id: "approach", title: "Approach", text: p.approach },
    { id: "evidence", title: "Evidence", text: p.evidence },
  ];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              name: p.title,
              headline: p.title,
              description: p.card_summary || p.lede,
              url: new URL(`/work/${p.slug}/`, metadataBase).toString(),
              image: new URL(`/work/${p.slug}/opengraph-image/`, metadataBase).toString(),
              creator: { "@type": "Person", "@id": `${metadataBase.origin}/#person`, name: "Yazid Salahudeen Mikail" },
              ...(p.website ? { sameAs: p.website } : {}),
              ...(p.location ? { spatialCoverage: p.location } : {}),
              keywords: p.tags.join(", "),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", metadataBase).toString() },
                { "@type": "ListItem", position: 2, name: "Work", item: new URL("/work/", metadataBase).toString() },
                { "@type": "ListItem", position: 3, name: p.card_title || p.title },
              ],
            },
          ],
        }}
      />
      <header className="border-b border-line">
        <Container className="pt-10 pb-12 sm:pt-14 sm:pb-20">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/70">
            <Link href="/work/" className="hover:text-accent">Work</Link> <span aria-hidden>/</span> <span>{p.card_title || p.title}</span>
          </nav>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-10">
            <h1 className="text-3xl font-medium sm:text-5xl lg:text-6xl">{p.title}</h1>
            <p className="font-serif text-lg leading-snug text-ink/85 sm:text-xl">{p.lede}</p>
          </div>
          <dl className="mt-10 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-4">
            {[
              ["Where", p.location],
              ["With", p.organisation],
              ["When", p.period],
              ["My role", p.role],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/70">{k}</dt>
                  <dd className="mt-1">{v}</dd>
                </div>
              ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            {p.website && (
              <a href={p.website} rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4 hover:text-clay">
                Visit {new URL(p.website).hostname.replace(/^www\./, "")} <Arrow />
              </a>
            )}
          </div>
          {p.photo && (() => {
            const ph = getPhoto(p.photo);
            const wide = !!ph && ph.width > ph.height;
            return <Photo id={p.photo} aspect={wide ? "aspect-[3/2]" : "aspect-[4/5]"} priority className={wide ? "mt-8 max-w-2xl" : "mt-8 max-w-xs"} sizes={wide ? "42rem" : "20rem"} />;
          })()}
        </Container>
      </header>

      <Container className="py-8 sm:py-12">
        <div className="divide-y divide-line">
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id} className="grid scroll-mt-24 gap-4 py-10 lg:grid-cols-[1fr_2fr] lg:gap-10">
              <h2 id={s.id} className="text-xl font-medium sm:text-2xl">{s.title}</h2>
              <div className="min-w-0 space-y-4 text-base">
              <Paras text={s.text} />
              {s.id === "evidence" && p.metrics.length > 0 && (
                <div className="overflow-x-auto pt-2">
                  <table className="w-full min-w-[28rem] border-collapse text-left text-base">
                    <caption className="pb-3 text-left text-sm text-ink/75">{p.metrics_caption}</caption>
                    <thead>
                      <tr className="border-b-2 border-ink">
                        <th scope="col" className="py-2 pr-4 font-semibold">Training sample</th>
                        <th scope="col" className="py-2 pr-4 text-right font-semibold">Accuracy</th>
                        <th scope="col" className="py-2 pr-4 text-right font-semibold">Precision</th>
                        <th scope="col" className="py-2 text-right font-semibold">Recall</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.metrics.map((m) => (
                        <tr key={m.sample} className="border-b border-line">
                          <th scope="row" className="py-2.5 pr-4 font-semibold">{m.sample}</th>
                          <td className="py-2.5 pr-4 text-right tabular-nums">{m.accuracy}</td>
                          <td className="py-2.5 pr-4 text-right tabular-nums">{m.precision}</td>
                          <td className="py-2.5 text-right tabular-nums">{m.recall}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              </div>
            </section>
          ))}

          <section aria-labelledby="limitations" className="grid scroll-mt-24 gap-4 py-10 lg:grid-cols-[1fr_2fr] lg:gap-10">
            <h2 id="limitations" className="text-xl font-medium sm:text-2xl">Limitations</h2>
            <ul className="list-disc space-y-2 rounded-r-2xl border-l-4 border-clay bg-stone p-6 pl-10 text-base sm:p-8 sm:pl-12">
              {p.limitations.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </section>

          <section aria-labelledby="sources" className="grid scroll-mt-24 gap-4 py-10 lg:grid-cols-[1fr_2fr] lg:gap-10">
            <h2 id="sources" className="text-xl font-medium sm:text-2xl">Sources</h2>
            <div className="min-w-0 space-y-4">
            {p.sources.length ? (
              <ul className="space-y-3">
                {p.sources.map((s) => (
                  <li key={s.label}>
                    {s.url ? (
                      <a href={s.url} rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:text-clay">{s.label}</a>
                    ) : (
                      s.label
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-ink/80">Public source documents for this case are being compiled and will be linked here once verified.</p>
            )}
            {insight && (
              <p>
                Related writing:{" "}
                <Link href={`/insights/${insight.slug}/`} className="text-accent underline underline-offset-4">{insight.title}</Link>
              </p>
            )}
            </div>
          </section>
        </div>

          <section aria-labelledby="next" className="on-dark mt-6 grid scroll-mt-24 gap-6 rounded-2xl bg-ink p-8 text-ivory sm:p-10 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-10">
            <div>
              <Eyebrow light>Next</Eyebrow>
              <h2 id="next" className="sr-only">Next</h2>
            </div>
            <div>
            {p.next_action && <p className="font-serif text-xl leading-snug">{p.next_action}</p>}
            <div className="mt-6">
              <Button href={ENQUIRY_LABEL[p.enquiry_type] ? contactFor(p.enquiry_type as Category) : "/contact/"} variant="gold">{ENQUIRY_LABEL[p.enquiry_type] ?? "Get in touch"} <Arrow /></Button>
            </div>
            </div>
          </section>
      </Container>

      {next && next.slug !== p.slug && (
        <Container className="border-t border-line py-12">
          <Link href={`/work/${next.slug}/`} className="group flex items-center justify-between gap-6">
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink/70">Next case study</span>
              <span className="mt-2 block font-serif text-2xl font-medium group-hover:text-accent">{next.card_title || next.title}</span>
            </span>
            <Arrow />
          </Link>
        </Container>
      )}
    </article>
  );
}
