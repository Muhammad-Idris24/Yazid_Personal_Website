import type { Metadata } from "next";
import { getAbout, getProjects } from "@/lib/content";
import { contactFor } from "@/lib/enquiry";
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
  const consulting = getAbout().consulting;
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Past work"
        intro="Consulting assignments, facilitation, institutional leadership and collaborative research. Each example states my role, what the wider team contributed and what came out of it."
      />
      <section aria-labelledby="consulting" className="border-b border-line py-12 sm:py-14">
        <Container>
          <h2 id="consulting" className="text-3xl font-medium sm:text-4xl">Consulting assignments</h2>
          <p className="mt-3 max-w-2xl text-ink/80">Independent assignments, with the capacity in which I worked.</p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-2">
            {consulting.map((c) => (
              <li key={c.client} className="bg-ivory p-7 sm:p-8">
                <p className="text-sm text-ink/70">{c.period}</p>
                <h3 className="mt-2 text-xl font-medium">{c.client}</h3>
                <p className="mt-1 font-semibold text-accent">{c.role}</p>
                <p className="mt-4 text-ink/85">{c.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Container className="py-12 sm:py-14">
        <h2 className="text-3xl font-medium sm:text-4xl">Case studies</h2>
        <p className="mt-3 max-w-2xl text-ink/80">Facilitation, institutional leadership and collaborative research, with the evidence available and what it cannot yet tell us.</p>
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <WorkCard key={p.slug} p={p} headingLevel={3} />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/research/">Research and publications <Arrow /></Button>
          <Button href={contactFor("advisory")} variant="outline">Discuss an assignment <Arrow /></Button>
        </div>
      </Container>
    </>
  );
}
