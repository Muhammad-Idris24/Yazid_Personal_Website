import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { UpRight } from "@/components/Header";
import { getAbout, getHome, getOrganisations, getProfile, getProjects, getServices, getSettings } from "@/lib/content";
import { contactFor, type Category } from "@/lib/enquiry";
import { canonical, siteUrl, withSocial, metadataBase } from "@/lib/site";
import { Arrow, Button, Container, Eyebrow, JsonLd, SectionHeading } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { PortraitSlot } from "@/components/PortraitSlot";

export const metadata: Metadata = withSocial({
  title: "Yazid Salahudeen Mikail — Strategy Consultant, Data Scientist and Facilitator",
  alternates: canonical("/"),
});

/** Three short examples: who was involved, what Yazid did and what came out of it. Links go only to finished pages. */
const EXAMPLES: { title: string; body: string; href: string; cta: string }[] = [
  {
    title: "A data strategy for water and sanitation in Kaduna",
    body: "At the Kaduna State Bureau of Statistics, I led a team of six fellows to design a data management strategy for tracking progress on clean water and sanitation. We focused on what the state needed to know to monitor Sustainable Development Goal 6.",
    href: "/services/#strategy",
    cta: "Explore strategy support",
  },
  {
    title: "A shared advocacy strategy in Katsina",
    body: "What happens when the people described in a public dataset help shape it? In Katsina, I facilitated a workshop for more than 30 public officials, young people, community leaders and disability representatives. Together they developed a joint advocacy strategy for more open and responsive public data.",
    href: "/work/katsina-data/",
    cta: "Read the case",
  },
  {
    title: "Helping climate founders explain where AI adds value",
    body: "I assessed the AI needs of two climate ventures in Ghana and Kenya working in agriculture and carbon accounting. I worked with their teams on technical choices and helped them explain their proposed solutions to potential investors.",
    href: contactFor("advisory"),
    cta: "Discuss technical advice",
  },
];

export default function Home() {
  const s = getSettings();
  const h = getHome();
  const a = getAbout();
  const sv = getServices();
  const profile = getProfile();
  const orgs = getOrganisations();
  const ayemoleSite = getProjects().find((p) => p.slug === "ayemole-ai")?.website;
  const sameAs = [s.linkedin_url, s.x_url, s.instagram_url].filter(Boolean);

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
          knowsAbout: ["Organisational strategy", "Facilitation", "Applied artificial intelligence", "Climate intelligence", "Data governance", "Public policy"],
          jobTitle: s.headline,
          description: profile.bio_50,
          url: siteUrl,
          ...(sameAs.length ? { sameAs } : {}),
          worksFor: orgs.filter((o) => o.website).map((o) => ({ "@type": "Organization", name: o.name, url: o.website })),
          alumniOf: { "@type": "CollegeOrUniversity", name: "Ahmadu Bello University, Zaria" },
          knowsLanguage: ["en", "ha", "yo"],
        }}
      />

      {/* OPENING — fills the screen below the header. Phones: portrait above, text over its faded lower edge. Desktop: slanted portrait on the right. */}
      <section className="on-dark relative isolate flex min-h-[calc(100svh-4.5rem-1px)] flex-col justify-end overflow-hidden bg-ink-900 text-ivory lg:justify-center">
        <div className="absolute inset-x-0 top-0 -z-10 h-[62%] lg:left-auto lg:h-full lg:w-[54%] min-[106rem]:w-[52%] lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
          {s.portrait ? (
            <Image
              src={s.portrait}
              alt={s.portrait_alt}
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              quality={85}
              className="object-cover object-[50%_15%]"
            />
          ) : (
            <div className="grid h-full place-items-center p-10"><PortraitSlot src="" alt="" initials="YSM" /></div>
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/75 via-40% to-transparent to-70% lg:hidden" />
        </div>

        <Container className="pt-[max(27svh,12.5rem)] pb-6 sm:pb-12 lg:pt-6 lg:pb-4">
          <div className="lg:w-[46%] min-[106rem]:w-[44%]">
            <Eyebrow light>{s.headline}</Eyebrow>
            <h1 className="mt-4 text-[2rem] leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:mt-6 lg:text-[clamp(2.5rem,min(4vw,7.5svh),4rem)] min-[106rem]:text-[3.25rem]">
              {s.core_statement}
            </h1>
            <p className="mt-4 max-w-xl text-base text-ivory/85 lg:mt-6 lg:text-lg">{sv.intro}</p>
            <p className="mt-3 hidden text-sm text-ivory/75 sm:block">
              Based in {s.location}. I work in {s.working_languages}.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-8 xl:w-max xl:flex-nowrap">
              <Button href={contactFor("advisory")} variant="gold">
                Discuss a consulting assignment <Arrow />
              </Button>
              <Button href={contactFor("facilitation")} variant="outline-light">
                Plan a workshop or retreat <Arrow />
              </Button>
            </div>
            <p className="mt-8 hidden max-w-xl border-t border-ivory/20 pt-5 text-sm text-ivory/80 xl:block">
              In Katsina, I led a workshop where more than 30 participants developed a shared advocacy strategy for public data.{" "}
              <Link href="/work/katsina-data/" className="inline-flex items-center gap-1 font-semibold text-gold underline underline-offset-4 hover:text-ivory">
                Read the case <Arrow />
              </Link>
            </p>
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="services" className="py-14 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="services" eyebrow="Services" title="How I work with organisations" />
            <Link href="/services/" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-clay">
              All services <Arrow />
            </Link>
          </div>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-3">
            {sv.services.map((x, i) => (
              <li key={x.id} className="flex flex-col bg-ivory p-7 sm:p-8">
                <span aria-hidden className="font-serif text-2xl text-accent">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-medium">{x.title}</h3>
                <p className="mt-3 flex-1 text-ink/80">{x.body}</p>
                <Link
                  href={x.id === "workshops" ? contactFor("facilitation") : `/services/#${x.id}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-clay"
                >
                  {x.cta} <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SELECTED WORK */}
      <section aria-labelledby="work" className="border-t border-line bg-white/40 py-14 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="work" eyebrow="Selected work" title="What changed in the room" />
            <Link href="/work/" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-clay">
              All work <Arrow />
            </Link>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
            <Photo id="thrive360-solution-lab" aspect="aspect-[4/3]" sizes="(min-width: 1024px) 38vw, 100vw" />
            <ol className="divide-y divide-line border-y border-line">
              {EXAMPLES.map((x) => (
                <li key={x.title} className="py-7">
                  <h3 className="text-lg font-medium sm:text-xl">{x.title}</h3>
                  <p className="mt-2 text-ink/80">{x.body}</p>
                  <Link href={x.href} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-clay">
                    {x.cta} <Arrow />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* FEATURED PROJECT */}
      <section aria-labelledby="feature" className="py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow>Featured project · AyéMọlẹ AI</Eyebrow>
            <h2 id="feature" className="mt-4 text-3xl font-medium sm:text-5xl">{h.feature_question}</h2>
          </div>
          <div>
            <p className="text-base text-ink/85">
              A farmer deciding when to plant has to know where the rain might fall, when it could arrive and how certain the forecast is. I founded Nest Africa AI Innovation Lab, where our team built AyéMọlẹ AI to help people ask questions like these in a language they use every day.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/work/ayemole-ai/">Explore AyéMọlẹ AI <Arrow /></Button>
              {ayemoleSite && (
                <a href={ayemoleSite} rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4 hover:text-clay">
                  Visit ayemoleai.com <UpRight />
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* FOUNDER PROFILE */}
      <section aria-labelledby="about" className="border-t border-line py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-10">
          <Photo id="meeting-name-placard" aspect="aspect-[4/3] lg:aspect-[4/5]" caption={false} className="lg:max-w-md" sizes="(min-width: 1024px) 30vw, 100vw" />
          <div>
            <Eyebrow>About</Eyebrow>
            <h2 id="about" className="mt-5 text-2xl leading-snug font-medium sm:text-3xl">{a.belief}</h2>
            <p className="mt-6 max-w-2xl text-base text-ink/80">{a.biography.split("\n\n")[0]}</p>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-3">
              {orgs.map((o) => (
                <li key={o.name} className="bg-ivory p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink/70">{o.role}</p>
                  {o.website ? (
                    <a href={o.website} rel="noopener noreferrer" className="mt-2 inline-flex items-start gap-1.5 font-serif text-lg leading-snug hover:text-accent">
                      {o.name} <span className="mt-1.5"><UpRight /></span>
                    </a>
                  ) : (
                    <p className="mt-2 font-serif text-lg leading-snug">{o.name}</p>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/about/" variant="outline">More about me <Arrow /></Button>
              <Button href="/organisations/" variant="outline">Organisations <Arrow /></Button>
            </div>
          </div>
        </Container>
      </section>

      {/* SPEAKING AND FACILITATION — a small selection */}
      <section aria-labelledby="room" className="border-t border-line py-14 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="room" eyebrow="Speaking and facilitation" title="On stage and in the room" />
            <Button href="/speaking/" variant="outline">Speaking and events <Arrow /></Button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Photo id="cop30-podium" aspect="aspect-[3/2]" sizes="(min-width: 768px) 30vw, 100vw" />
            <Photo id="ai-impact-summit-panel" aspect="aspect-[3/2]" sizes="(min-width: 768px) 30vw, 100vw" />
            <Photo id="rcoy-youth-statement" aspect="aspect-[3/2]" sizes="(min-width: 768px) 30vw, 100vw" />
          </div>
        </Container>
      </section>

      {/* CLOSING INVITATION */}
      <section aria-labelledby="closing" className="pb-14 sm:pb-16">
        <Container>
        <div className="on-dark grid gap-8 rounded-2xl bg-ink px-6 py-10 text-ivory sm:px-10 sm:py-12 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-10">
          <div>
            <Eyebrow light>Work with me</Eyebrow>
            <h2 id="closing" className="mt-4 text-3xl font-medium sm:text-4xl">What does your team need to agree on?</h2>
          </div>
          <div>
            <p className="text-base text-ivory/90">
              Tell me who needs to be involved, what is still undecided and when you need a plan. I’ll suggest a format for the work.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {(["advisory", "facilitation"] as Category[]).map((t, i) => (
                <Button key={t} href={contactFor(t)} variant={i === 0 ? "gold" : "outline-light"}>
                  {i === 0 ? "Discuss an assignment" : "Plan a workshop or retreat"} <Arrow />
                </Button>
              ))}
            </div>
          </div>
        </div>
        </Container>
      </section>
    </>
  );
}
