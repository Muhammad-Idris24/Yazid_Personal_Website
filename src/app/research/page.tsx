import type { Metadata } from "next";
import { formatDate, getResearch } from "@/lib/content";
import { contactFor } from "@/lib/enquiry";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero, SmartLink, TextLink } from "@/components/ui";

export const metadata: Metadata = withSocial({
  title: "AI, Agriculture & Climate Research – Yazid Mikail",
  description: "Read my co-authored work on crop classification and climate policy alongside research by the team at Nest Africa AI Innovation Lab.",
  alternates: canonical("/research/"),
});

const INTRO =
  "I’m interested in the decisions people make with imperfect information. Can satellite data help us understand what farmers grow? How useful is a rainfall model to someone deciding when to plant? What would convince a public institution that an AI tool is ready to use?";

const GROUPS = [
  { kind: "co-authored", title: "Work I co-authored", intro: "" },
  { kind: "institutional", title: "Research from Nest Africa AI Innovation Lab", intro: "I lead the Lab’s research strategy. The publications below credit the researchers responsible for each study." },
] as const;

export default function Research() {
  const all = getResearch();
  return (
    <>
      <PageHero title="Research and publications" intro={INTRO} />
      <Container className="space-y-16 py-12 sm:py-16">
        {GROUPS.map((g) => {
          const items = all.filter((r) => r.kind === g.kind);
          if (!items.length) return null;
          return (
            <section key={g.kind} aria-labelledby={g.kind}>
              <h2 id={g.kind} className="text-3xl font-medium sm:text-4xl">{g.title}</h2>
              {g.intro && <p className="mt-4 max-w-2xl text-ink/85">{g.intro}</p>}
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {items.map((r) => (
                  <li key={r.title} className="grid gap-3 py-8 md:grid-cols-[8rem_1fr] md:gap-10">
                    <p className="font-serif text-xl">{formatDate(r.date, "year")}</p>
                    <div className="max-w-3xl">
                      <h3 className="text-xl font-medium sm:text-2xl">
                        {r.url ? <SmartLink href={r.url} className="underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent">{r.title}</SmartLink> : r.title}
                      </h3>
                      <p className="mt-2 text-sm font-semibold text-ink/75">{[r.type, r.venue].filter(Boolean).join(" · ")}</p>
                      <p className="mt-2 text-ink/85">{r.authors}</p>
                      {r.summary && <p className="mt-3 text-ink/85">{r.summary}</p>}
                      {r.related_case && <TextLink href={`/work/${r.related_case}/`} className="mt-3">Read the project summary</TextLink>}
                    </div>
                  </li>
                ))}
              </ul>
              {g.kind === "institutional" && <TextLink href="https://nestafrica.ai/research" className="mt-7">Explore the Lab’s research</TextLink>}
            </section>
          );
        })}
        <Button href={contactFor("research")}>Discuss a research collaboration <Arrow /></Button>
      </Container>
    </>
  );
}
