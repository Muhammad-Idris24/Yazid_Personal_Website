import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getAllInsights, getEvents, getHome, getServices, getSettings, TOPICS } from "@/lib/content";
import { contactFor } from "@/lib/enquiry";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, Paras, TextLink } from "@/components/ui";
import { Closing } from "@/components/Closing";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { Photo } from "@/components/Photo";
import { PortraitSlot } from "@/components/PortraitSlot";

export const metadata: Metadata = withSocial({
  title: "Yazid Salahudeen Mikail – AI & Climate Consultant in Nigeria",
  description: "I help NGOs, public institutions and founders use AI, respond to climate risks and measure progress towards the SDGs. Based in Kaduna, Nigeria.",
  alternates: canonical("/"),
});

const h2 = "text-3xl font-medium sm:text-4xl";

export default function Home() {
  const s = getSettings();
  const h = getHome();
  const services = getServices().services.filter((x) => x.home_title);
  const engagements = getEvents().filter((e) => e.home_title).sort((a, b) => a.section.localeCompare(b.section) || a.order - b.order);
  const latest = getAllInsights().slice(0, 2);

  return (
    <>
      <PersonJsonLd />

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
            <h1 className="text-[2rem] leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-[clamp(2.5rem,min(4vw,7.5svh),4rem)] min-[106rem]:text-[3.25rem]">
              {h.greeting}
            </h1>
            <p className="mt-3 text-left font-serif text-lg leading-snug text-gold sm:text-xl lg:mt-4 lg:text-2xl">{h.role_line}</p>
            <div className="mt-4 max-w-xl space-y-3 text-base text-ivory/85 lg:mt-6 lg:space-y-4 lg:text-lg">
              <Paras text={h.intro} />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-8">
              <Button href={contactFor("advisory")} variant="gold">
                Discuss a project <Arrow />
              </Button>
              <Button href={contactFor("facilitation")} variant="outline-light">
                Plan a workshop or retreat <Arrow />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* EXPERIENCE */}
      <section aria-label="Experience" className="border-b border-line bg-stone">
        <Container>
          <ul className="grid gap-x-10 gap-y-5 py-7 sm:grid-cols-3 sm:py-8">
            {h.experience.map((x) => (
              <li key={x.figure}>
                <span className="block font-serif text-2xl font-medium sm:text-3xl">{x.figure}</span>{" "}
                <span className="mt-1 block text-sm text-ink/80 sm:text-base">{x.label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="services" className="py-14 sm:py-16">
        <Container>
          <h2 id="services" className={h2}>When to bring me in</h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-3">
            {services.map((x) => (
              <li key={x.id} className="flex flex-col bg-ivory p-7 sm:p-8">
                <h3 className="text-xl font-medium">{x.home_title}</h3>
                <p className="mt-3 flex-1 text-ink/80">{x.home_body}</p>
                <TextLink href={`/services/#${x.id}`} className="mt-6">{x.home_cta}</TextLink>
              </li>
            ))}
          </ul>
          <TextLink href="/services/" className="mt-7">See all services, including enterprise mentoring and grant review</TextLink>
        </Container>
      </section>

      {/* SELECTED WORK */}
      <section aria-labelledby="work" className="border-t border-line bg-white/40 py-14 sm:py-16">
        <Container>
          <h2 id="work" className={h2}>A few things I’ve worked on</h2>
          <ol className="mt-8 grid gap-x-10 border-b border-line md:grid-cols-3">
            {h.examples.map((x) => (
              <li key={x.title} className={`border-t border-line py-7 ${x.photo ? "grid gap-6 md:col-span-3 md:grid-cols-2 md:items-center md:gap-10" : ""}`}>
                {x.photo && <Photo id={x.photo} aspect="aspect-[3/2]" sizes="(min-width: 768px) 45vw, 100vw" />}
                <div>
                  <h3 className={`font-medium ${x.photo ? "text-2xl sm:text-3xl" : "text-xl"}`}>
                    <Link href={x.href} className="underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent">{x.title}</Link>
                  </h3>
                  <p className={`mt-3 text-ink/80 ${x.photo ? "sm:text-lg" : ""}`}>{x.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
            <TextLink href="/work/">Explore my work by sector</TextLink>
            <TextLink href="/research/">Read my research and publications</TextLink>
          </div>
        </Container>
      </section>

      {/* SPEAKING AND FACILITATION */}
      <section aria-labelledby="speaking" className="border-t border-line py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <Photo id="cop30-podium" aspect="aspect-[3/2]" sizes="(min-width: 1024px) 38vw, 100vw" />
          <div>
            <h2 id="speaking" className={h2}>Speaking and facilitation</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {engagements.map((e) => (
                <li key={e.file}>
                  <Link href={`/speaking/#${e.anchor}`} className="group block py-5">
                    <span className="block font-serif text-lg leading-snug font-medium group-hover:text-accent sm:text-xl">{e.home_title}</span>
                    <span className="mt-1 block text-sm font-semibold text-ink/75">{e.home_note}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink href="/speaking/">See more talks, panels and workshops</TextLink>
              <TextLink href={contactFor("speaking")}>Invite me to speak</TextLink>
            </div>
          </div>
        </Container>
      </section>

      {/* PERSONAL NOTE AND WRITING */}
      <section aria-labelledby="about" className="border-t border-line bg-white/40 py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div>
            <h2 id="about" className={h2}>{h.personal_title}</h2>
            <p className="mt-5 text-base text-ink/85 sm:text-lg">{h.personal_body}</p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink href="/about/">Get to know me</TextLink>
              <TextLink href="/insights/">Read my writing</TextLink>
            </div>
          </div>
          {latest.length > 0 && (
            <ul className="divide-y divide-line border-y border-line lg:self-start">
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/insights/${p.slug}/`} className="group block py-6">
                    <span className="block text-sm text-ink/70"><time dateTime={p.date}>{formatDate(p.date)}</time> · {TOPICS[p.topic]}</span>
                    <span className="mt-1.5 block font-serif text-xl leading-snug font-medium group-hover:text-accent">{p.title}</span>
                    <span className="body-text mt-2 line-clamp-2 block text-ink/80">{p.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <div className="pt-14 sm:pt-16"><Closing /></div>
    </>
  );
}
