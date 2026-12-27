import type { Metadata } from "next";
import { ENGAGEMENT_LABELS, formatDate, getEvents, getProfile, getResources } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { contactFor } from "@/lib/enquiry";
import { Arrow, Button, Container, PageHero, Paras } from "@/components/ui";
import { Photo, PhotoGallery } from "@/components/Photo";
import { CopyButton } from "@/components/CopyButton";

export const metadata: Metadata = withSocial({
  title: "Invite Yazid Mikail to Speak or Facilitate — AI, Climate and Data",
  description: "Signature topics, session formats, speaker biographies and how to invite Yazid Salahudeen Mikail to speak, moderate or facilitate.",
  alternates: canonical("/speaking/"),
});

const TOPICS = [
  { t: "When a forecast changes language", q: "What happens when a message about possible rain becomes a promise?" },
  { t: "Which AI pilot deserves a second round?", q: "Compare error rates, staff time and human review costs before scaling." },
  { t: "Who gets a say in public data?", q: "Designing consultations that lead to meaningful next steps." },
  { t: "Young people at the climate table", q: "Lessons from building the Africa Youth Climate Action Plan with partners in 45 countries." },
];

const FORMATS = [
  { t: "Keynote or talk", d: "A focused talk for conferences, summits and public events." },
  { t: "Panel or moderation", d: "Panel contributions, or moderating a discussion between speakers." },
  { t: "Workshop or training", d: "Hands-on sessions for teams, young people and public officials." },
  { t: "Interview or podcast", d: "Media interviews on AI, climate information and data governance." },
];

const FIRST = ["cop31-unfccc-table", "youngo-podium-baku", "wssd-doha-2025", "cop31-gauc-pavilion", "igf-riyadh-2024", "rcoy-africa-accra"];
const MORE = [
  "baku-podium-azerbaijan-flag", "west-africa-igf-2025", "cop31-ghana-pavilion", "people-centred-tech-summit", "ai-impact-summit-2026", "mozilla-festival", "kano-poetry-festival-panel",
  "mozfest-2026-announcement", "kaduna-youth-women-empowerment", "cop31-antalya-wall", "kaduna-digital-peace",
  "youngo-delegate-seat",
];

const KIND_LABEL = { speaking: "Speaking / presenting", facilitation: "Facilitation", teaching: "Teaching", attendance: "Attendance", media: "Media coverage" } as const;

export default function Speaking() {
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
        title="Invite me to speak or facilitate"
        intro="I speak, moderate and facilitate on climate information, responsible AI and data governance, in English, Hausa and Yoruba. I have facilitated youth-led trainings in more than 15 countries and spoken at high-level meetings, including at the United Nations."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={contactFor("speaking")}>Invite me to speak <Arrow /></Button>
          <Button href={contactFor("facilitation")} variant="outline">Plan a workshop <Arrow /></Button>
        </div>
      </PageHero>

      {/* TOPICS AND FORMATS */}
      <Container className="grid gap-14 py-12 sm:py-14 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
        <section aria-labelledby="topics">
          <h2 id="topics" className="text-2xl font-medium sm:text-3xl">Signature topics</h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
            {TOPICS.map((x, i) => (
              <li key={x.t} className="bg-ivory p-7">
                <span aria-hidden className="font-serif text-2xl text-accent">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-medium">{x.t}</h3>
                <p className="mt-2 text-ink/80">{x.q}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="formats">
          <h2 id="formats" className="text-2xl font-medium sm:text-3xl">Formats</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {FORMATS.map((f) => (
              <li key={f.t} className="py-4">
                <h3 className="font-semibold">{f.t}</h3>
                <p className="mt-1 text-ink/80">{f.d}</p>
              </li>
            ))}
          </ul>
          <Photo id="egri-facilitator-2026" aspect="aspect-[4/5]" className="mt-8 max-w-xs" sizes="20rem" />
        </section>
      </Container>

      {/* BIOGRAPHIES */}
      <section aria-labelledby="bios-h" className="scroll-mt-24 bg-stone py-12 sm:py-14" id="bios">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="bios-h" className="text-2xl font-medium sm:text-3xl">Speaker biographies</h2>
            <p className="mt-3 text-ink/80">For programmes, introductions and press. Please use them as written.</p>
          </div>
          <div className="space-y-4">
            {bios.map((b, i) => (
              <details key={b.id} className="faq-item overflow-hidden rounded-xl bg-ivory ring-1 ring-ink/10" open={i === 0}>
                <summary className="flex min-h-14 items-center justify-between px-5 py-4 text-base font-semibold">
                  Biography — {b.label}
                  <span aria-hidden className="faq-icon text-base">+</span>
                </summary>
                <div className="space-y-4 px-5 pb-6 text-ink/90">
                  <Paras text={b.text} />
                  <CopyButton text={b.text} label={`Copy ${b.label} biography`} />
                </div>
              </details>
            ))}
            <div className="on-dark rounded-xl bg-ink p-6 text-ivory">
              <h3 className="font-sans text-xs font-medium tracking-[0.18em] text-ivory/70">Host introduction</h3>
              <p className="mt-3 font-serif text-lg leading-relaxed">{p.host_intro}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* PHOTOS — a small selection first */}
      <section aria-labelledby="moments" className="py-12 sm:py-14">
        <Container>
          <h2 id="moments" className="text-2xl font-medium sm:text-3xl">On stage and in the room</h2>
          <p className="mt-3 max-w-2xl text-ink/80">Negotiations, summits, workshops and community events. Captions describe what each photo shows.</p>
          <PhotoGallery className="mt-10" ids={FIRST} />
          <details className="group mt-10">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border border-ink/25 bg-white/60 px-5 text-sm font-semibold hover:border-ink hover:bg-white">
              <span className="group-open:hidden">Show {MORE.length} more photos</span>
              <span className="hidden group-open:inline">Hide additional photos</span>
            </summary>
            <PhotoGallery className="mt-10" ids={MORE} />
          </details>
        </Container>
      </section>

      {events.length > 0 && (
        <Container className="border-t border-line py-12 sm:py-14">
          <h2 className="text-2xl font-medium sm:text-3xl">Engagements and coverage</h2>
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
        </Container>
      )}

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

      <section aria-label="Invite Yazid" className="pb-14 sm:pb-16">
        <Container>
        <div className="on-dark flex flex-col gap-6 rounded-2xl bg-ink px-6 py-8 text-ivory sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <h2 className="text-2xl font-medium sm:text-3xl">Planning an event?</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={contactFor("speaking")} variant="gold">Invite me to speak <Arrow /></Button>
            <Button href={contactFor("facilitation")} variant="outline-light">Plan a workshop <Arrow /></Button>
          </div>
        </div>
        </Container>
      </section>
    </>
  );
}
