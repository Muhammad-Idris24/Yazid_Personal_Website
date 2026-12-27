import type { Metadata } from "next";
import Link from "next/link";
import { getAbout, getPhoto, getProfile, getSettings } from "@/lib/content";
import { contactFor } from "@/lib/enquiry";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, Eyebrow, Paras } from "@/components/ui";
import { UpRight } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { CopyButton } from "@/components/CopyButton";

export const metadata: Metadata = withSocial({
  title: "About Yazid Salahudeen Mikail — Strategy Consultant, Data Scientist and Founder",
  description:
    "Nigerian strategy consultant, data scientist and facilitator, and founder of Nest Africa AI Innovation Lab. Biography, leadership journey, consulting work, education, recognition and speaker biographies.",
  alternates: canonical("/about/"),
});

const h2 = "text-3xl font-medium sm:text-4xl";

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
      {/* HEADER */}
      <section className="border-b border-line">
        <Container className="pt-10 pb-10 sm:pt-14 sm:pb-12">
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-5 text-4xl font-medium sm:text-5xl lg:text-6xl">{s.name}</h1>
          <p className="mt-5 max-w-2xl text-base text-ink/80 sm:text-lg">{a.positioning}</p>
        </Container>
      </section>

      {/* BIOGRAPHY */}
      <section aria-label="Biography" className="py-12 sm:py-14">
        <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <div className="space-y-5 text-base text-ink/90 sm:text-lg">
            <Paras text={a.biography} />
            <dl className="grid gap-6 border-t border-line pt-8 text-sm sm:grid-cols-3">
              {s.location && (
                <div><dt className="font-semibold uppercase tracking-wider text-ink/70">Based in</dt><dd className="mt-1">{s.location}</dd></div>
              )}
              {a.languages && (
                <div className="sm:col-span-2"><dt className="font-semibold uppercase tracking-wider text-ink/70">Languages</dt><dd className="mt-1">{a.languages}</dd></div>
              )}
              {social.length > 0 && (
                <div className="sm:col-span-3">
                  <dt className="font-semibold uppercase tracking-wider text-ink/70">Follow</dt>
                  <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                    {social.map((x) => (
                      <a key={x.href} href={x.href} rel="me noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-clay">
                        {x.label} <UpRight />
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <Photo id={a.portrait} caption={false} priority className="w-full max-w-md lg:justify-self-end" sizes="(min-width: 1024px) 28rem, 100vw" />
        </Container>
      </section>

      {/* JOURNEY AND PHILOSOPHY */}
      <section aria-labelledby="journey" className="border-t border-line py-12 sm:py-14">
        <Container>
          <h2 id="journey" className={h2}>My journey and philosophy</h2>
          <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {a.journey.map((j) => (
              <li key={j.title} className="border-t-2 border-gold pt-5">
                <p className="text-sm font-semibold text-ink/70">{j.period}</p>
                <h3 className="mt-2 text-xl font-medium">{j.title}</h3>
                <p className="mt-3 text-ink/80">{j.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.3fr] lg:gap-10">
            <p className="font-serif text-2xl leading-snug italic sm:text-3xl">{a.belief}</p>
            <p className="text-base text-ink/85 sm:text-lg">{a.approach}</p>
          </div>

          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {a.roles.map((r) => (
              <li key={r.title} className="border-t border-ink/40 pt-5">
                <h3 className="text-lg font-medium">{r.title}</h3>
                <p className="mt-2 text-sm text-ink/80">{r.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* MILESTONES */}
      <section aria-labelledby="milestones" className="border-t border-line bg-white/40 py-12 sm:py-14">
        <Container>
          <h2 id="milestones" className={h2}>Leadership journey and milestones</h2>
          <ol className="mt-10 divide-y divide-line border-y border-ink/30">
            {a.milestones.map((m) => (
              <li key={m.role + m.organisation} className="grid gap-2 py-7 md:grid-cols-[13rem_1fr] md:gap-10">
                <div>
                  <p className="text-sm text-ink/70">{m.period}</p>
                  {m.current && (
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                      <span aria-hidden className="size-1.5 rounded-full bg-accent" /> Current role
                    </p>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-medium sm:text-xl">{m.role}</h3>
                  <p className="mt-1 font-semibold text-ink/85">{m.organisation}</p>
                  {m.focus && <p className="mt-2 max-w-3xl text-ink/80">{m.focus}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* CONSULTING ASSIGNMENTS */}
      <section aria-labelledby="consulting" className="py-12 sm:py-14">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="consulting" className={h2}>Consulting assignments</h2>
              <p className="mt-3 max-w-2xl text-ink/80">Independent assignments, with the capacity in which I worked.</p>
            </div>
            <Button href="/services/" variant="outline">Services <Arrow /></Button>
          </div>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-2">
            {a.consulting.map((c) => (
              <li key={c.client} className="bg-ivory p-7 sm:p-8">
                <p className="text-sm text-ink/70">{c.period}</p>
                <h3 className="mt-2 text-xl font-medium">{c.client}</h3>
                <p className="mt-1 font-semibold text-accent">{c.role}</p>
                <p className="mt-4 text-ink/85">{c.body}</p>
              </li>
            ))}
          </ul>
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

      {/* BIOGRAPHY FOR EVENT ORGANISERS */}
      <section aria-labelledby="bios" className="py-12 sm:py-14">
        <Container>
          <h2 id="bios" className={h2}>Biography for event organisers</h2>
          <p className="mt-3 text-ink/80">Ready-to-use text for programmes, introductions and speaker pages.</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-[16rem_1fr_1fr] lg:gap-12">
            <Photo id="portrait-hero" caption={false} aspect="aspect-[4/5]" className="max-w-[16rem]" sizes="16rem" />
            <div className="border-t border-ink/30 pt-5">
              <h3 className="font-semibold text-accent">Short biography</h3>
              <p className="mt-3 text-ink/85">{a.short_bio}</p>
              <CopyButton text={a.short_bio} label="Copy short biography" className="mt-5" />
            </div>
            <div className="border-t border-ink/30 pt-5">
              <h3 className="font-semibold text-accent">One-line biography</h3>
              <p className="mt-3 text-ink/85">{a.one_line_bio}</p>
              <CopyButton text={a.one_line_bio} label="Copy one-line biography" className="mt-5" />
              {p.host_intro && (
                <>
                  <h3 className="mt-10 font-semibold text-accent">Host introduction</h3>
                  <p className="mt-3 text-ink/85">{p.host_intro}</p>
                  <CopyButton text={p.host_intro} label="Copy host introduction" className="mt-5" />
                </>
              )}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-8">
            {headshot && (
              <a href={headshot.src} download="yazid-salahudeen-mikail-headshot.jpg" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-5 text-sm font-semibold text-ivory hover:bg-accent">
                Download headshot (JPG)
              </a>
            )}
            <Link href="/speaking/#bios" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink/25 bg-white/60 px-5 text-sm font-semibold hover:border-ink hover:bg-white">
              Longer biographies <Arrow />
            </Link>
          </div>
        </Container>
      </section>

      {/* CLOSING */}
      <section aria-labelledby="closing" className="pb-14 sm:pb-16">
        <Container>
        <div className="grid gap-8 rounded-2xl bg-stone px-6 py-10 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <h2 id="closing" className={h2}>What does your team need to agree on?</h2>
            <p className="mt-4 max-w-2xl text-ink/85">
              Consulting, workshops and retreats, speaking or a research collaboration: tell me what you want to achieve and I’ll suggest a format.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <Button href={contactFor("advisory")}>Discuss an assignment <Arrow /></Button>
            <Button href={contactFor("facilitation")} variant="outline">Plan a workshop or retreat <Arrow /></Button>
          </div>
        </div>
        </Container>
      </section>
    </>
  );
}
