import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { UpRight } from "@/components/Header";
import { getAllInsights, getHome, getOrganisations, getProfile, getProjects, getSettings, formatDate, TOPICS } from "@/lib/content";
import { canonical, siteUrl, withSocial, metadataBase } from "@/lib/site";
import { Arrow, Button, Container, Eyebrow, JsonLd, SectionHeading } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { WorkCard } from "@/components/WorkCard";
import { Faq } from "@/components/Faq";
import { PortraitSlot } from "@/components/PortraitSlot";

export const metadata: Metadata = withSocial({
  title: "Yazid Salahudeen Mikail — Applied AI and Climate Intelligence",
  alternates: canonical("/"),
});

export default function Home() {
  const s = getSettings();
  const h = getHome();
  const profile = getProfile();
  const projects = getProjects();
  const selected = ["crop-mapping", "katsina-data"]
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);
  const orgs = getOrganisations();
  const site = (name: string) => orgs.find((o) => o.name === name)?.website || undefined;
  const ayemoleSite = projects.find((p) => p.slug === "ayemole-ai")?.website;
  const latest = getAllInsights()[0];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": `${metadataBase.origin}/#person`,
          name: s.name,
          alternateName: ["Yazid S. Mikail", "Yazid Mikail"],
          image: new URL(s.portrait, metadataBase).toString(),
          nationality: { "@type": "Country", name: "Nigeria" },
          knowsAbout: ["Applied artificial intelligence", "Climate intelligence", "Weather and climate information services", "Data governance", "Public policy", "Remote sensing"],
          jobTitle: s.headline,
          description: profile.bio_50,
          ...(siteUrl ? { url: siteUrl } : {}),
          ...(s.linkedin_url ? { sameAs: [s.linkedin_url] } : {}),
          worksFor: orgs.filter((o) => o.website).map((o) => ({ "@type": "Organization", name: o.name, url: o.website })),
          alumniOf: { "@type": "CollegeOrUniversity", name: "Ahmadu Bello University, Zaria" },
          knowsLanguage: ["en", "ha"],
        }}
      />

      {/* HERO */}
      <section className="pt-4 sm:pt-6">
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-stone lg:min-h-[38rem]">
            <div className="relative h-[24rem] sm:h-[30rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%]">
              {s.portrait ? (
                <Image
                  src={s.portrait}
                  alt={s.portrait_alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  quality={85}
                  className="object-cover object-[50%_22%]"
                />
              ) : (
                <div className="grid h-full place-items-center bg-ink/90 p-10"><PortraitSlot src="" alt="" initials="YSM" /></div>
              )}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-stone via-stone/10 to-transparent lg:bg-gradient-to-r lg:from-stone lg:via-stone/25 lg:to-transparent" />
            </div>

            <div className="relative z-10 px-6 pb-10 sm:px-10 lg:w-[54%] lg:px-12 lg:py-24">
              <Eyebrow>{h.hero_identity}</Eyebrow>
              <h1 className="mt-6">
                <span className="block font-serif text-xl font-medium text-ink/80 sm:text-2xl">{s.name}</span>
                <span className="mt-3 block font-serif text-[2.35rem] leading-[1.06] font-medium tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">
                  {s.core_statement}
                </span>
              </h1>
              <p className="mt-6 max-w-md text-base text-ink/80">{h.hero_intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact/">
                  Discuss an assignment <UpRight />
                </Button>
                <Button href="/work/" variant="outline">
                  Explore my work <UpRight />
                </Button>
              </div>
            </div>

            <Link
              href="/work/ayemole-ai/"
              className="group absolute right-5 bottom-5 z-10 hidden max-w-[19rem] items-center gap-3 rounded-xl bg-ink/75 p-2.5 pr-3 text-ivory shadow-lg backdrop-blur-md hover:bg-ink/90 lg:flex"
            >
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-lg bg-gold font-serif text-xl text-ink">A</span>
              <span className="min-w-0">
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ivory/70">Currently leading</span>
                <span className="block font-serif text-lg leading-tight">AyéMọlẹ AI</span>
                <span className="block truncate text-xs text-ivory/75">Nest Africa AI Innovation Lab</span>
              </span>
              <span aria-hidden className="ml-1 grid size-8 shrink-0 place-items-center rounded-full bg-ivory text-ink"><UpRight /></span>
            </Link>
          </div>
        </Container>
      </section>

      {/* AFFILIATIONS — names only, no logos (none are cleared) */}
      <section aria-label="Organisations and collaborations" className="border-b border-line">
        <Container className="flex flex-col gap-4 py-8 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink/75">Organisations &amp; collaborations</p>
          <ul className="flex flex-wrap items-center gap-x-9 gap-y-3 text-ink/70">
            <li className="font-serif text-lg">{site("Nest Africa AI Innovation Lab") ? <a href={site("Nest Africa AI Innovation Lab")} rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">Nest Africa AI Innovation Lab</a> : "Nest Africa AI Innovation Lab"}</li>
            <li className="text-sm font-semibold tracking-[0.12em] uppercase">Nest Africa AI Consult</li>
            <li className="font-serif text-lg italic">{site("Ripple Green Integrated Limited") ? <a href={site("Ripple Green Integrated Limited")} rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">Ripple Green Integrated</a> : "Ripple Green Integrated"}</li>
            <li className="font-mono text-sm">Africa Youth Mobilisation for COP</li>
            <li className="text-base font-semibold">GPSDD · Data Values</li>
          </ul>
        </Container>
      </section>

      {/* ABOUT */}
      <section aria-labelledby="about" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr]">
          <div className="grid content-start gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <Photo id="working-laptop" aspect="aspect-[4/3]" caption={false} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" />
          <dl className="grid content-start gap-px overflow-hidden rounded-2xl bg-line text-sm">
            {[
              ["Professional headline", s.headline],
              ["Founder", "Nest Africa AI Innovation Lab"],
              ["Founder / CEO & Chairman", "Ripple Green Integrated Limited"],
              ["Co-author", "Africa Youth Climate Action Plan"],
              ...(s.show_location && s.location ? [["Based in", s.location]] : []),
              ["Works in", s.working_languages],
            ].map(([k, v]) => (
              <div key={k} className="bg-stone px-6 py-5">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/70">{k}</dt>
                <dd className="mt-1 font-serif text-lg">{v}</dd>
              </div>
            ))}
          </dl>
          </div>
          <div>
            <Eyebrow>About</Eyebrow>
            <h2 id="about" className="mt-5 text-2xl leading-snug font-medium sm:text-3xl">{profile.training}</h2>
            <p className="mt-6 max-w-2xl text-base text-ink/80">{profile.bio_50}</p>
            <div className="mt-8">
              <Button href="/about/" variant="outline">
                More about me <UpRight />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* FEATURED QUESTION */}
      <section aria-labelledby="feature" className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Eyebrow>AyéMọlẹ AI · Nest Africa AI Innovation Lab</Eyebrow>
            <h2 id="feature" className="mt-4 text-3xl font-medium sm:text-5xl">
              {h.feature_question}
            </h2>
          </div>
          <div>
            <p className="text-base text-ink/85">{h.feature_body}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/work/ayemole-ai/">
                Explore AyéMọlẹ AI <Arrow />
              </Button>
            </div>
            {ayemoleSite && (
              <a href={ayemoleSite} rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4 hover:text-clay">
                Visit ayemoleai.com <UpRight />
              </a>
            )}
          </div>
        </Container>
      </section>

      {/* SELECTED WORK */}
      <section aria-labelledby="work" className="pb-20 sm:pb-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="work" eyebrow="Selected work" title="Evidence you can inspect" />
            <Link href="/work/" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent hover:text-clay">
              All case studies <Arrow />
            </Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {selected.map((p) => (
              <WorkCard key={p.slug} p={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* IN THE ROOM */}
      <section aria-labelledby="room" className="border-t border-line py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="room" eyebrow="In the room" title="Panels, negotiations and launches" />
            <Button href="/speaking/" variant="outline">Speaking and events <UpRight /></Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Photo id="cop30-podium" aspect="aspect-[16/10]" className="md:col-span-2 md:row-span-2" sizes="(min-width: 768px) 66vw, 100vw" />
            <Photo id="youngo-podium-baku" aspect="aspect-[16/10]" sizes="(min-width: 768px) 33vw, 100vw" />
            <Photo id="rcoy-africa-accra" aspect="aspect-[16/10]" sizes="(min-width: 768px) 33vw, 100vw" />
            <Photo id="wssd-doha-2025" aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" />
            <Photo id="ai-impact-summit-panel" aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" />
            <Photo id="kano-poetry-festival-panel" aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
        </Container>
      </section>

      {/* WORK WITH ME */}
      <section aria-labelledby="advisory" className="on-dark bg-ink text-ivory">
        <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[0.8fr_1fr_1fr] lg:items-center lg:gap-14">
          <Photo id="portrait-suit-seated" aspect="aspect-[4/3] lg:aspect-[4/5]" caption={false} className="hidden sm:block" sizes="(min-width: 1024px) 25vw, 100vw" />
          <div>
            <Eyebrow light>Work with me</Eyebrow>
            <h2 id="advisory" className="mt-4 text-3xl font-medium sm:text-4xl">
              Bring me a decision you need to make
            </h2>
          </div>
          <div>
            <p className="text-base text-ivory/90">{h.work_with_me}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/advisory/" variant="gold">
                Explore advisory services
              </Button>
              <Button href="/speaking/" variant="outline-light">
                Invite me to speak
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ORGANISATIONS */}
      <section aria-labelledby="orgs" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="orgs" eyebrow="Organisations" title="Where the work happens" intro={h.organisations_intro} />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-ink/15 md:grid-cols-3">
            {orgs.map((o) => (
              <li key={o.name} className="flex flex-col bg-ivory p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/70">{o.kind}</p>
                <h3 className="mt-3 text-xl font-medium">{o.name}</h3>
                <p className="mt-2 text-sm font-semibold text-accent">{[o.role, o.period].filter(Boolean).join(" · ")}</p>
                <p className="mt-4 flex-1 text-ink/80">{o.summary.split(". ")[0]}.</p>
                {o.website && (
                  <a href={o.website} rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4 hover:text-clay">
                    {new URL(o.website).hostname.replace(/^www\./, "")} <UpRight />
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/organisations/" variant="outline">
              Find the right organisation <Arrow />
            </Button>
          </div>
        </Container>
      </section>

      {/* NOTEBOOK */}
      <section aria-labelledby="notebook" className="bg-stone py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>From my notebook</Eyebrow>
            {latest ? (
              <>
                <h2 id="notebook" className="mt-4 text-2xl font-medium sm:text-4xl">
                  {latest.title}
                </h2>
                <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-ink/70">
                  {TOPICS[latest.topic]} · {formatDate(latest.date)}
                </p>
              </>
            ) : (
              <h2 id="notebook" className="mt-4 text-2xl font-medium sm:text-4xl">
                Writing on AI, climate and public policy
              </h2>
            )}
          </div>
          <div className="lg:pt-10">
            <p className="text-base text-ink/85">
              {latest ? latest.excerpt : "Essays are being prepared and will appear here once they are published."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {latest && (
                <Button href={`/insights/${latest.slug}/`}>
                  Read the essay <Arrow />
                </Button>
              )}
              <Button href="/contact/" variant="outline">
                Get in touch
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading id="faq" eyebrow="Working together" title="Frequently asked questions" />
          <Faq items={h.faq} />
        </Container>
      </section>
    </>
  );
}
