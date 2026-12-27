import type { Metadata } from "next";
import { getOrganisations } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero } from "@/components/ui";
import { UpRight } from "@/components/Header";
import { contactFor } from "@/lib/enquiry";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "Nest Africa and Ripple Green — Yazid Mikail",
  description: "Nest Africa AI Innovation Lab, Nest Africa AI Consult and Ripple Green Integrated Limited: which organisation to contact.",
  alternates: canonical("/organisations/"),
});

export default function Organisations() {
  const orgs = getOrganisations();
  return (
    <>
      <PageHero
        eyebrow="Organisations"
        title="Find the right organisation"
        intro="Each organisation has a different remit. Use the notes below to choose where to start; if you are unsure, ask me for an introduction."
      />
      <Container className="space-y-6 py-14">
        {orgs.map((o, i) => (
          <article key={o.name} className="grid gap-8 rounded-2xl bg-stone p-8 lg:grid-cols-[1fr_1.5fr] lg:p-12">
            <div>
              <span aria-hidden className="font-serif text-4xl font-medium text-accent">0{i + 1}</span>
              <h2 className="mt-3 text-2xl font-medium">{o.name}</h2>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-ink/70">{o.kind}</p>
              <p className="mt-4 font-semibold text-accent">{[o.role, o.period].filter(Boolean).join(" · ")}</p>
              {o.photo && <Photo id={o.photo} aspect="aspect-[3/2]" className="mt-6 max-w-sm" sizes="(min-width: 1024px) 24rem, 100vw" />}
              {o.website && (
                <a href={o.website} rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline">
                  Visit website <UpRight />
                </a>
              )}
            </div>
            <div className="space-y-4 text-base text-ink/85">
              <p>{o.summary}</p>
              {o.detail && <p>{o.detail}</p>}
              {o.who_should_contact && (
                <p className="border-l-4 border-gold pl-4 text-base">
                  <span className="font-semibold">Who should get in touch: </span>
                  {o.who_should_contact}
                </p>
              )}
            </div>
          </article>
        ))}
        <div className="pt-6">
          <Button href={contactFor("company")}>Request a team proposal or introduction <Arrow /></Button>
        </div>
      </Container>
    </>
  );
}
