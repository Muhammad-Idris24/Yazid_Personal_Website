import type { Metadata } from "next";
import Link from "next/link";
import { getExpertise, getProjects } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero, Paras } from "@/components/ui";
import { PhotoGallery } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "Applied AI, Climate and Data Governance — Yazid Mikail",
  description: "Applied AI and data science, climate intelligence and Earth observation, data governance and public policy, and institutional learning.",
  alternates: canonical("/expertise/"),
});

export default function Expertise() {
  const e = getExpertise();
  const projects = getProjects();
  return (
    <>
      <PageHero eyebrow="Services · Expertise" title="Four questions I help teams answer" intro={e.intro} />
      <Container className="pt-10">
        <PhotoGallery cols={3} ids={["just-transition-talk", "beta-project-responsible-ai", "genz-electoral-integrity"]} />
      </Container>
      <Container className="py-14">
        <ol className="divide-y divide-line border-y border-line">
          {e.areas.map((a, i) => {
            const rel = projects.find((p) => p.slug === a.related_case);
            return (
              <li key={a.title} className="grid gap-6 py-12 lg:grid-cols-[5rem_1fr_1.4fr]">
                <span aria-hidden className="font-serif text-4xl font-medium text-accent">0{i + 1}</span>
                <div>
                  <h2 className="text-xl font-medium sm:text-2xl">{a.title}</h2>
                  <p className="mt-3 font-serif text-lg italic text-accent">{a.question}</p>
                </div>
                <div className="space-y-4 text-base text-ink/85">
                  <Paras text={a.body} />
                  {rel && (
                    <Link href={`/work/${rel.slug}/`} className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent hover:text-clay">
                      Case study: {rel.card_title || rel.title} <Arrow />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        {e.open_questions && <p className="mt-8 max-w-3xl font-serif text-xl leading-snug">{e.open_questions}</p>}
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/services/">Explore services <Arrow /></Button>
          <Button href="/research/" variant="outline">Research and publications</Button>
        </div>
      </Container>
    </>
  );
}
