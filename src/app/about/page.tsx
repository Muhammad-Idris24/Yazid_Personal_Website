import type { Metadata } from "next";
import Link from "next/link";
import { getAbout, getPhoto, getProfile, getSettings, type RoleItem } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Container, Eyebrow, Paras, RichParas, SmartLink, TextLink } from "@/components/ui";
import { Closing } from "@/components/Closing";
import { CopyButton } from "@/components/CopyButton";
import { UpRight } from "@/components/Header";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "About Yazid Salahudeen Mikail – Founder of Nest Africa AI Innovation Lab",
  description: "From community organising in Kaduna to UN climate negotiations, meet the data scientist, founder and facilitator behind Nest Africa AI Innovation Lab.",
  alternates: canonical("/about/"),
});

const h2 = "text-3xl font-medium sm:text-4xl";

function Roles({ items }: { items: RoleItem[] }) {
  return (
    <ul className="mt-6 divide-y divide-line border-y border-ink/30">
      {items.map((m) => (
        <li key={m.role + m.organisation} className="grid gap-2 py-6 md:grid-cols-[13rem_1fr] md:gap-10">
          <p className="text-sm text-ink/70 md:pt-1">{m.period}</p>
          <div>
            <h4 className="text-lg font-medium sm:text-xl">
              {m.url ? <SmartLink href={m.url} className="underline decoration-accent/40 underline-offset-4 hover:text-accent">{m.organisation}</SmartLink> : m.organisation}
            </h4>
            <p className="mt-1 font-semibold text-ink/85">{m.role}</p>
            <div className="mt-2 max-w-3xl text-ink/80"><RichParas text={m.focus} /></div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  const a = getAbout();
  const s = getSettings();
  const p = getProfile();
  const headshot = getPhoto("portrait-hero");
  const social = [
    { href: s.linkedin_url, label: "LinkedIn" },
    { href: s.x_url, label: "X (Twitter)" },
    { href: s.instagram_url, label: "Instagram" },
  ].filter((x) => x.href);

  return (
    <>
      <PersonJsonLd />
      <section className="border-b border-line">
        <Container className="pt-10 pb-10 sm:pt-14 sm:pb-12">
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-5 text-4xl font-medium sm:text-5xl lg:text-6xl">{s.name}</h1>
          <p className="mt-5 max-w-2xl text-base text-ink/80 sm:text-lg">{s.headline}</p>
        </Container>
      </section>

      {/* STORY */}
      <section aria-labelledby="story" className="py-12 sm:py-14">
        <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <div>
            <h2 id="story" className={h2}>A little about me</h2>
            <div className="mt-6 space-y-5 text-base text-ink/90 sm:text-lg"><Paras text={a.story} /></div>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start lg:justify-self-end">
            <Photo id={a.portrait} caption={false} priority className="w-full max-w-md" sizes="(min-width: 1024px) 28rem, 100vw" />
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {social.map((x) => (
                <li key={x.href}>
                  <a href={x.href} rel="me noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-clay">
                    {x.label} <UpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* WORKING LOCATIONS */}
      <section aria-labelledby="working" className="border-t border-line bg-stone py-12 sm:py-14">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <h2 id="working" className={h2}>Working across borders and time zones</h2>
          <div className="space-y-5 text-base text-ink/90 sm:text-lg"><Paras text={a.working} /></div>
        </Container>
      </section>

      {/* ROLES */}
      <section aria-labelledby="milestones" className="py-12 sm:py-14">
        <Container>
          <h2 id="milestones" className={h2}>Where I’ve worked</h2>
          <h3 className="mt-8 text-2xl font-medium">What I do now</h3>
          <Roles items={a.current} />
          <TextLink href="/organisations/" className="mt-6">Explore the organisations I work with</TextLink>
          <h3 className="mt-12 text-2xl font-medium">Selected previous roles</h3>
          <Roles items={a.previous} />
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <TextLink href="/work/">See my consultancy, mentorship and programme work</TextLink>
            <CopyButton text={p.bio_100} label="Copy a speaker biography" />
          </div>
        </Container>
      </section>

      {/* EDUCATION */}
      <section aria-labelledby="education" className="border-t border-line py-12 sm:py-14">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <div>
            <h2 id="education" className={h2}>Education and professional development</h2>
            {a.learning && <p className="mt-5 text-ink/80">{a.learning}</p>}
          </div>
          <div className="space-y-10">
            <ul className="divide-y divide-line border-y border-line">
              {a.education.map((e) => (
                <li key={e.title} className="py-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70">Degree</p>
                  <h3 className="mt-1 text-lg font-medium">{e.title}</h3>
                  <p className="text-ink/80">{e.institution}</p>
                </li>
              ))}
            </ul>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70">Certifications and training</h3>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {a.certifications.map((c) => (
                  <li key={c} className="border-l-2 border-gold pl-3 text-ink/85">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* RECOGNITION */}
      <section aria-labelledby="recognition" className="on-dark bg-ink py-12 text-ivory sm:py-14">
        <Container className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <div>
            <h2 id="recognition" className={h2}>Selected recognition</h2>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Recognition and selections</h3>
                <ul className="mt-4 divide-y divide-ivory/15">
                  {a.recognition.map((r) => (
                    <li key={r.title} className="py-4">
                      <p className="font-semibold">{r.title}</p>
                      {r.detail && <p className="mt-1 text-sm text-ivory/75">{r.detail}</p>}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Fellowships</h3>
                <ul className="mt-4 divide-y divide-ivory/15">
                  {a.fellowships.map((f) => (
                    <li key={f} className="py-4 font-semibold">{f}</li>
                  ))}
                </ul>
                <h3 className="mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-gold">Memberships</h3>
                <ul className="mt-4 space-y-2 text-ivory/85">
                  {a.memberships.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>
          </div>
          <Photo id="portrait-suit-standing" caption={false} aspect="aspect-[4/5]" className="w-full max-w-sm lg:justify-self-end [&_figcaption]:text-ivory/75" sizes="(min-width: 1024px) 24rem, 100vw" />
        </Container>
      </section>

      {/* FOR EVENT ORGANISERS */}
      <section aria-label="For event organisers" className="py-12 sm:py-14">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/speaking/#bio" className="font-serif text-xl font-medium underline decoration-accent/40 underline-offset-4 hover:text-accent sm:text-2xl">
            Speaker biographies and host introduction
          </Link>
          {headshot && (
            <a href={headshot.src} download="yazid-salahudeen-mikail-headshot.jpg" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink/25 bg-white/60 px-5 text-sm font-semibold hover:border-ink hover:bg-white">
              Download headshot (JPG)
            </a>
          )}
        </Container>
      </section>

      <Closing />
    </>
  );
}
