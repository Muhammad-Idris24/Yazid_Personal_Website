import type { Metadata } from "next";
import { getAdvisory } from "@/lib/content";
import { canonical } from "@/lib/site";
import { Arrow, Button, Container, PageHero } from "@/components/ui";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "AI and Climate Advisory Services — Yazid Mikail",
  description: "Independent review, applied research, climate programme design, policy advice and executive learning.",
  alternates: canonical("/advisory/"),
};

export default function Advisory() {
  const a = getAdvisory();
  return (
    <>
      <PageHero eyebrow="Advisory" title="Work with me" intro={a.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact/">Discuss an assignment <Arrow /></Button>
          <Button href="/speaking/" variant="outline">Invite me to speak</Button>
        </div>
      </PageHero>
      <Container className="grid gap-10 py-20 lg:grid-cols-[1fr_3fr] lg:gap-14">
        <Photo id="portrait-suit-standing" caption={false} aspect="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[3/4]" className="lg:sticky lg:top-8 lg:self-start" sizes="(min-width: 1024px) 25vw, 100vw" />
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-ink/15 md:grid-cols-2">
          {a.services.map((s, i) => (
            <li key={s.title} className="flex flex-col bg-ivory p-8">
              <span aria-hidden className="text-sm font-semibold text-clay">0{i + 1}</span>
              <h2 className="mt-3 text-xl font-medium">{s.title}</h2>
              <p className="mt-3 flex-1 text-ink/85">{s.body}</p>
              {s.outputs && (
                <p className="mt-5 border-t border-line pt-4 text-sm">
                  <span className="font-semibold uppercase tracking-wider text-ink/70">Possible outputs: </span>
                  {s.outputs}
                </p>
              )}
            </li>
          ))}
          <li className="on-dark flex flex-col justify-between bg-ink p-8 text-ivory">
            <h2 className="text-xl font-medium">How we would work together</h2>
            <p className="mt-3 text-ivory/85">{a.how_we_work}</p>
            <div className="mt-6"><Button href="/contact/" variant="gold">Start a conversation</Button></div>
          </li>
        </ul>
      </Container>
    </>
  );
}
