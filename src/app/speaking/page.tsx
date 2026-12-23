import type { Metadata } from "next";
import { ENGAGEMENT_LABELS, formatDate, getEvents, getProfile, getResources, getSettings } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { mailtoFor } from "@/lib/enquiry";
import { Arrow, Button, Container, PageHero, Paras } from "@/components/ui";
import { Photo, PhotoGallery } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "Invite Yazid Mikail to Speak on AI and Climate",
  description: "Signature topics, speaker biographies, host introduction and how to invite Yazid Salahudeen Mikail to speak or facilitate.",
  alternates: canonical("/speaking/"),
});

const TOPICS = [
  { t: "When a forecast changes language", q: "What happens when a message about possible rain becomes a promise?" },
  { t: "Which AI pilot deserves a second round?", q: "Compare error rates, staff time and human review costs." },
  { t: "Who gets a say in public data?", q: "Design consultations with meaningful next steps." },
  { t: "From a satellite image to a policy claim", q: "How evaluation metrics can change conclusions." },
];

const KIND_LABEL = { speaking: "Speaking / presenting", facilitation: "Facilitation", teaching: "Teaching", attendance: "Attendance", media: "Media coverage" } as const;

export default function Speaking() {
  const s = getSettings();
  const p = getProfile();
  const events = getEvents();
  const resources = getResources();
  const bios = [
    { id: "50", label: "50 words", text: p.bio_50 },
    { id: "100", label: "100 words", text: p.bio_100 },
    { id: "150", label: "150 words", text: p.bio_150 },
    { id: "250", label: "250 words", text: p.bio_250 },
  ];

  return (
    <>
      <PageHero
        eyebrow="Speaking & facilitation"
        title="Invite me to speak"
        intro="I speak and facilitate workshops on climate information, responsible AI adoption and data governance, in English and Hausa."
      >
        <div className="mt-8"><Button href={s.email ? mailtoFor(s.email, "speaking") : "/contact/"}>Send a speaking enquiry <Arrow /></Button></div>
      </PageHero>

      <section aria-label="Photos from panels and events" className="pt-14 sm:pt-16">
        <Container className="grid gap-6 md:grid-cols-3">
          <Photo id="cop30-podium" aspect="aspect-[16/10]" className="md:col-span-2" priority sizes="(min-width: 768px) 60vw, 100vw" />
          <Photo id="egri-facilitator-2026" aspect="aspect-[16/10] md:aspect-[4/5]" sizes="(min-width: 768px) 30vw, 100vw" />
        </Container>
      </section>

      <section aria-labelledby="moments" className="py-16 sm:py-20">
        <Container>
          <h2 id="moments" className="text-2xl font-medium sm:text-3xl">On stage and in the room</h2>
          <p className="mt-3 max-w-2xl text-ink/80">
            Negotiations, summits, workshops and community events. Captions describe what each photo shows.
          </p>
          <PhotoGallery
            className="mt-10"
            ids={[
              "cop31-unfccc-table",
              "youngo-podium-baku",
              "wssd-doha-2025",
              "cop31-gauc-pavilion",
              "igf-riyadh-2024",
              "rcoy-africa-accra",
              "baku-podium-azerbaijan-flag",
              "west-africa-igf-2025",
              "rcoy-youth-statement",
              "cop31-ghana-pavilion",
              "people-centred-tech-summit",
              "ai-impact-summit-panel",
              "just-transition-talk",
              "beta-project-responsible-ai",
              "ai-impact-summit-2026",
              "genz-electoral-integrity",
              "mozilla-festival",
              "kano-poetry-festival-panel",
              "mozfest-2026-announcement",
              "kaduna-youth-women-empowerment",
              "cop31-antalya-wall",
              "thrive360-solution-lab",
              "workshop-facilitation",
              "kaduna-digital-peace",
              "youngo-delegate-seat",
              "aycap-launch-2022",
            ]}
          />
        </Container>
      </section>

      <Container className="py-20">
        <h2 className="text-2xl font-medium sm:text-3xl">Signature topics</h2>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-ink/15 md:grid-cols-2">
          {TOPICS.map((x, i) => (
            <li key={x.t} className="bg-ivory p-8">
              <span aria-hidden className="font-serif text-3xl font-medium text-gold">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-medium">{x.t}</h3>
              <p className="mt-2 text-ink/80">{x.q}</p>
            </li>
          ))}
        </ul>
      </Container>

      <section aria-labelledby="bios" className="bg-stone py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="bios" className="text-2xl font-medium sm:text-3xl">Biographies</h2>
            <p className="mt-3 text-ink/80">For programmes, introductions and press. Please use them as written.</p>
          </div>
          <div className="space-y-4">
            {bios.map((b, i) => (
              <details key={b.id} className="faq-item overflow-hidden rounded-xl bg-ivory ring-1 ring-ink/10" open={i === 0}>
                <summary className="flex min-h-14 items-center justify-between px-5 py-4 text-base font-semibold">
                  Biography — {b.label}
                  <span aria-hidden className="faq-icon text-base">+</span>
                </summary>
                <div className="space-y-4 px-5 pb-6 text-ink/90"><Paras text={b.text} /></div>
              </details>
            ))}
            <div className="on-dark rounded-xl bg-ink p-6 text-ivory">
              <h3 className="font-sans text-xs font-medium tracking-[0.18em] text-ivory/70">Host introduction</h3>
              <p className="mt-3 font-serif text-lg leading-relaxed">{p.host_intro}</p>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-20">
        <h2 className="text-2xl font-medium sm:text-3xl">Engagements and coverage</h2>
        <p className="mt-3 max-w-2xl text-ink/80">
          Each entry states what actually happened — invited, selected, attended, delivered or covered — and the role confirmed by its source.
        </p>
        {events.length ? (
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {events.map((e) => (
              <li key={e.title + e.topic} className="grid gap-3 py-6 md:grid-cols-[9rem_1fr_auto] md:items-baseline">
                <p className="text-sm font-semibold uppercase tracking-wider text-ink/70">{formatDate(e.date, e.date_precision)}</p>
                <div>
                  <h3 className="text-lg font-medium">{e.title}</h3>
                  <p className="text-ink/80">{[e.role, e.topic].filter(Boolean).join(" — ")}</p>
                  {e.source_url && (
                    <a href={e.source_url} rel="noopener noreferrer" className="mt-1 inline-block text-sm text-accent underline underline-offset-4">Source</a>
                  )}
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider">
                  {KIND_LABEL[e.kind]} · {ENGAGEMENT_LABELS[e.engagement_status]}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 border-l-4 border-gold pl-4 text-ink/85">
            Verified engagements will be listed here once each event, date and role has been confirmed against its source.
          </p>
        )}
        {resources.length > 0 && (
          <section aria-labelledby="resources" className="mt-16">
            <h2 id="resources" className="text-2xl font-medium sm:text-3xl">Resources</h2>
            <ul className="mt-6 space-y-4">
              {resources.map((r) => (
                <li key={r.file}>
                  <a href={r.file} className="font-semibold text-accent underline underline-offset-4" download>{r.title}</a>
                  {r.description && <p className="text-ink/80">{r.description}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="mt-12"><Button href="/contact/">Invite me to speak <Arrow /></Button></div>
      </Container>
    </>
  );
}
