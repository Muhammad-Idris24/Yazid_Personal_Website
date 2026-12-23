import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero } from "@/components/ui";
import { WorkCard } from "@/components/WorkCard";

export const metadata: Metadata = withSocial({
  title: "Selected AI and Public Policy Projects — Yazid Mikail",
  description: "Case studies on multilingual climate information, satellite crop mapping, public data governance and youth climate policy.",
  alternates: canonical("/work/"),
});

export default function Work() {
  const projects = getProjects();
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Case studies"
        intro="Each case sets out my role, what the wider team contributed, the evidence available and what it cannot yet tell us."
      />
      <Container className="py-20">
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p) => (
            <WorkCard key={p.slug} p={p} headingLevel={2} />
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-3">
          <Button href="/research/">Research and publications <Arrow /></Button>
          <Button href="/contact/" variant="outline">Discuss an assignment</Button>
        </div>
      </Container>
    </>
  );
}
