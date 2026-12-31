import type { Metadata } from "next";
import { getOrganisations } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero } from "@/components/ui";
import { UpRight } from "@/components/Header";
import { contactFor } from "@/lib/enquiry";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "Nest Africa and Ripple Green – Yazid Mikail",
  description: "Find the right team for research partnerships, specialist consulting, climate innovation, technology and geospatial services.",
  alternates: canonical("/organisations/"),
});

export default function Organisations() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Organisations I work through"
        intro="If you’d like to work with me directly, send me a note. If you need an institutional partner or a team of specialists, here’s where to start."
      />
      <Container className="py-12 sm:py-16">
        <ul className="divide-y divide-line border-y border-line">
          {getOrganisations().map((o) => (
            <li key={o.name} className="grid gap-6 py-9 sm:py-10 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-14">
              <div>
                <h2 className="text-2xl font-medium sm:text-3xl">{o.name}</h2>
                {o.role && <p className="mt-2 text-sm font-semibold text-ink/75">{[o.role, o.period].filter(Boolean).join(" · ")}</p>}
                <p className="mt-4 max-w-2xl text-ink/85 sm:text-lg">{o.summary}</p>
                {o.website && (
                  <a href={o.website} rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4 hover:text-clay">
                    Visit {o.name} <UpRight />
                  </a>
                )}
              </div>
              {o.photo && <Photo id={o.photo} caption={false} aspect="aspect-[3/2]" className="max-w-md" sizes="(min-width: 1024px) 28rem, 100vw" />}
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/contact/">Send me a note <Arrow /></Button>
          <Button href={contactFor("company")} variant="outline">Request a team proposal or introduction <Arrow /></Button>
        </div>
      </Container>
    </>
  );
}
