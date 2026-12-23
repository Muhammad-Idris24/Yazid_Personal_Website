import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getResearch } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Container, PageHero } from "@/components/ui";

export const metadata: Metadata = withSocial({
  title: "Research and Publications — Yazid Salahudeen Mikail",
  description: "Co-authored research and policy publications, plus selected institutional research from Nest Africa AI Innovation Lab.",
  alternates: canonical("/research/"),
});

export default function Research() {
  const all = getResearch();
  const groups = [
    { kind: "co-authored", title: "Co-authored", intro: "Every author is credited. Results belong to the author group." },
    { kind: "institutional", title: "Selected institutional research from Nest Africa", intro: "Institutional selections from the Lab’s catalogue. They are not attributed to Yazid as an individual author unless the catalogue says so." },
  ] as const;

  return (
    <>
      <PageHero eyebrow="Research" title="Research and publications" />
      <Container className="space-y-20 py-20">
        {groups.map((g) => {
          const items = all.filter((r) => r.kind === g.kind);
          if (!items.length) return null;
          return (
            <section key={g.kind} aria-labelledby={g.kind}>
              <h2 id={g.kind} className="text-2xl font-medium sm:text-3xl">{g.title}</h2>
              <p className="mt-3 max-w-2xl text-ink/80">{g.intro}</p>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                {items.map((r) => (
                  <li key={r.title} className="grid gap-4 py-8 md:grid-cols-[8rem_1fr]">
                    <p className="text-sm font-semibold uppercase tracking-wider text-ink/70">{formatDate(r.date, r.date_precision)}</p>
                    <div>
                      <h3 className="text-xl font-medium">
                        {r.url ? (
                          <a href={r.url} rel="noopener noreferrer" className="hover:text-accent">{r.title}</a>
                        ) : (
                          r.title
                        )}
                      </h3>
                      <p className="mt-2">{r.authors}</p>
                      {r.venue && <p className="mt-1 text-sm italic text-ink/75">{r.venue}</p>}
                      {r.summary && <p className="mt-3 text-ink/85">{r.summary}</p>}
                      <div className="mt-3 flex flex-wrap gap-5 text-sm font-semibold uppercase tracking-wider">
                        {r.url && (
                          <a href={r.url} rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-clay">
                            Read the paper <Arrow />
                          </a>
                        )}
                        {r.related_case && (
                          <Link href={`/work/${r.related_case}/`} className="inline-flex items-center gap-2 text-accent hover:text-clay">
                            Case study <Arrow />
                          </Link>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </Container>
    </>
  );
}
