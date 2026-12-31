import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getEvents, getProfile, getResources, getSpeaking, type EVENT_SECTIONS } from "@/lib/content";
import { contactFor } from "@/lib/enquiry";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero, Paras } from "@/components/ui";
import { CopyButton } from "@/components/CopyButton";
import { Engagements } from "@/components/Engagements";
import { OpenTarget } from "@/components/OpenTarget";
import { PhotoGallery } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "AI & Climate Speaker and Workshop Facilitator – Yazid Mikail",
  description: "Explore my talks at COP30 and the Global NDC Conference, policy workshops and training. Invite me to speak, moderate a panel or facilitate a retreat.",
  alternates: canonical("/speaking/"),
});

/** A working session, then a speaking photograph, then a policy meeting. */
const FIRST = ["workshop-facilitation", "cop30-podium", "cop31-unfccc-table", "cop31-gauc-pavilion", "wssd-doha-2025", "youngo-podium-baku"];
const MORE = [
  "ai-impact-summit-panel", "igf-riyadh-2024", "rcoy-africa-accra", "baku-podium-azerbaijan-flag", "west-africa-igf-2025", "cop31-ghana-pavilion",
  "people-centred-tech-summit", "ai-impact-summit-2026", "mozilla-festival", "kano-poetry-festival-panel", "mozfest-2026-announcement",
  "kaduna-youth-women-empowerment", "cop31-antalya-wall", "kaduna-digital-peace", "youngo-delegate-seat", "egri-facilitator-2026",
];

function Section({ id, title, tone = "", children }: { id: string; title: string; tone?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`border-b border-line py-12 sm:py-16 ${tone}`}>
      <Container className="grid gap-6 lg:grid-cols-[1fr_2.4fr] lg:gap-14">
        <h2 id={`${id}-h`} className="text-3xl font-medium sm:text-4xl">{title}</h2>
        <div className="min-w-0">{children}</div>
      </Container>
    </section>
  );
}

export default function Speaking() {
  const p = getProfile();
  const sp = getSpeaking();
  const events = getEvents();
  const inSection = (s: (typeof EVENT_SECTIONS)[number]) => events.filter((e) => e.section === s);
  const resources = getResources();
  const bios = [
    { label: "50 words", text: p.bio_50, copy: "Copy 50-word biography" },
    { label: "100 words", text: p.bio_100, copy: "Copy 100-word biography" },
    { label: "Host introduction", text: p.host_intro, copy: "Copy host introduction" },
  ];

  return (
    <>
      <OpenTarget />
      <PageHero title="Speaking and facilitation" intro={sp.intro}>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={contactFor("speaking")}>Invite me to speak <Arrow /></Button>
          <Button href={contactFor("facilitation")} variant="outline">Plan a workshop or retreat <Arrow /></Button>
          <CopyButton text={p.bio_100} label="Copy my biography" className="min-h-11 px-5" />
        </div>
      </PageHero>

      <Section id="talks" title="Selected talks and panels">
        <Engagements items={inSection("talks")} more="See all talks" fewer="Show fewer talks" />
      </Section>
      <Section id="workshops" title="Workshops and facilitation" tone="bg-white/40">
        <Engagements items={inSection("workshops")} more="See all workshops" fewer="Show fewer workshops" />
      </Section>
      <Section id="invited" title="Invited sessions and webinars">
        <Engagements items={inSection("invited")} />
      </Section>
      <Section id="media" title="Media and recognition" tone="bg-white/40">
        <Engagements items={inSection("media")} />
      </Section>

      <Section id="topics" title="Topics you can invite me to speak about">
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
          {sp.topics.map((x, i) => (
            <li key={x.title} className={`bg-ivory p-6 sm:p-7 ${i === sp.topics.length - 1 && i % 2 === 0 ? "sm:col-span-2" : ""}`}>
              <h3 className="text-lg font-medium sm:text-xl">{x.title}</h3>
              <p className="mt-2 text-ink/80">{x.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-ink/90"><strong className="font-semibold">Formats</strong> — {sp.formats}</p>
      </Section>

      <Section id="bio" title="Speaker biographies and host introduction" tone="bg-stone">
        <span id="bios" />
        <div className="space-y-4">
          {bios.map((b) => (
            <div key={b.label} className="rounded-xl bg-ivory p-6 ring-1 ring-ink/10 sm:p-7">
              <h3 className="text-lg font-medium">{b.label}</h3>
              <div className="mt-3 text-ink/90"><Paras text={b.text} /></div>
              <CopyButton text={b.text} label={b.copy} className="mt-5" />
            </div>
          ))}
        </div>
      </Section>

      <section id="gallery" aria-labelledby="gallery-h" className="py-12 sm:py-16">
        <Container>
          <h2 id="gallery-h" className="text-3xl font-medium sm:text-4xl">Gallery</h2>
          <PhotoGallery className="mt-8" cols={3} ids={FIRST} />
          <details className="group mt-9">
            <summary className="inline-flex min-h-11 list-none items-center rounded-lg border border-ink/25 bg-white/60 px-5 text-sm font-semibold hover:border-ink hover:bg-white">
              <span className="group-open:hidden">More photographs</span>
              <span className="hidden group-open:inline">Fewer photographs</span>
            </summary>
            <PhotoGallery className="mt-8" ids={MORE} />
          </details>
        </Container>
      </section>

      {resources.length > 0 && (
        <Container className="pb-12">
          <h2 className="text-2xl font-medium sm:text-3xl">Resources</h2>
          <ul className="mt-6 space-y-4">
            {resources.map((r) => (
              <li key={r.file}>
                <a href={r.file} className="font-semibold text-accent underline underline-offset-4" download>{r.title}</a>
                {r.description && <p className="text-ink/80">{r.description}</p>}
              </li>
            ))}
          </ul>
        </Container>
      )}

      <section aria-labelledby="invite" className="pb-14 sm:pb-16">
        <Container>
          <div className="on-dark flex flex-col gap-6 rounded-2xl bg-ink px-6 py-8 text-ivory sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <h2 id="invite" className="text-2xl font-medium sm:text-3xl">Planning an event?</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href={contactFor("speaking")} variant="gold">Invite me to speak <Arrow /></Button>
              <Button href={contactFor("facilitation")} variant="outline-light">Plan a workshop or retreat <Arrow /></Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
