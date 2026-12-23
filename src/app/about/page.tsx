import type { Metadata } from "next";
import { EXPERIENCE_TYPES, getExperience, getProfile, getSettings } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero, Paras } from "@/components/ui";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "About Yazid Salahudeen Mikail — Data Scientist and Founder",
  description: "Nigerian data scientist and founder of Nest Africa AI Innovation Lab, working on applied AI, climate intelligence and public policy.",
  alternates: canonical("/about/"),
});

export default function About() {
  const p = getProfile();
  const s = getSettings();
  const exp = getExperience();
  const groups = (Object.keys(EXPERIENCE_TYPES) as (keyof typeof EXPERIENCE_TYPES)[])
    .map((t) => ({ type: t, label: EXPERIENCE_TYPES[t], items: exp.filter((e) => e.type === t) }))
    .filter((g) => g.items.length);

  const opening = [p.about_intro, p.flood_story_approved ? p.flood_story : ""].filter(Boolean).join(" ");

  return (
    <>
      <PageHero eyebrow="About me" title={s.name} intro={s.headline} />

      <Container className="grid gap-14 py-16 sm:py-20 md:grid-cols-[2fr_3fr] lg:grid-cols-[1fr_2fr] lg:gap-20">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <Photo id="portrait-blue-shirt" caption={false} className="mb-8" priority sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw" />
          <p className="font-serif text-xl leading-snug">{s.core_statement}</p>
          <dl className="mt-8 space-y-4 text-sm">
            {s.show_location && s.location && (
              <div><dt className="font-semibold uppercase tracking-wider text-ink/70">Based in</dt><dd>{s.location}</dd></div>
            )}
            {s.working_languages && (
              <div><dt className="font-semibold uppercase tracking-wider text-ink/70">Works in</dt><dd>{s.working_languages}</dd></div>
            )}
            {p.education && (
              <div><dt className="font-semibold uppercase tracking-wider text-ink/70">Education</dt><dd>{p.education}</dd></div>
            )}
          </dl>
        </aside>

        <div className="space-y-14 text-base sm:text-lg">
          <section className="space-y-5">
            <p>{opening}</p>
            <p>{p.training}</p>
          </section>
          <section aria-labelledby="started" className="space-y-5">
            <h2 id="started" className="text-2xl font-medium">Where I started</h2>
            <Paras text={p.where_i_started} />
          </section>
          <section aria-labelledby="current" className="space-y-5 scroll-mt-8">
            <h2 id="current" className="text-2xl font-medium">What I work on now</h2>
            <Paras text={p.current_work} />
          </section>
          <section aria-labelledby="build" className="space-y-5">
            <h2 id="build" className="text-2xl font-medium">What I want to build</h2>
            <Paras text={p.what_i_want_to_build} />
            {p.hobbies_approved && <p>{p.hobbies}</p>}
          </section>
        </div>
      </Container>

      <section aria-labelledby="photos" className="border-t border-line py-20">
        <Container>
          <h2 id="photos" className="text-2xl font-medium sm:text-3xl">At work and beyond</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            <Photo id="portrait-traditional-cap" aspect="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo id="nest-africa-stand" aspect="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo id="portrait-black-and-white" aspect="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo id="nest-africa-banner" aspect="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo id="portrait-garden" aspect="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo id="abuja-2021" aspect="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo id="portrait-glasses" aspect="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo id="coast-outdoors" aspect="aspect-[4/3]" className="col-span-2" sizes="(min-width: 1024px) 50vw, 100vw" />
            <Photo id="outdoors-by-water" aspect="aspect-[4/3]" className="col-span-2" sizes="(min-width: 1024px) 50vw, 100vw" />
            <Photo id="portrait-white-shirt" aspect="aspect-[4/3]" className="col-span-2" sizes="(min-width: 1024px) 50vw, 100vw" />
            <Photo id="workshop-facilitation" aspect="aspect-[4/3]" className="col-span-2" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </Container>
      </section>

      <section aria-labelledby="record" className="border-t border-line bg-white/50 py-20">
        <Container>
          <h2 id="record" className="text-2xl font-medium sm:text-3xl">Record</h2>
          <p className="mt-3 max-w-2xl text-ink/80">
            Roles, assignments, advisory work, teaching, mentorship and fellowships are listed separately. Dates appear only where they are supported.
          </p>
          <div className="mt-12 grid gap-12 md:grid-cols-2 xl:grid-cols-3">
            {groups.map((g) => (
              <section key={g.type} aria-labelledby={`g-${g.type}`}>
                <h3 id={`g-${g.type}`} className="border-b border-ink pb-2 font-sans text-xs font-medium tracking-[0.18em]">
                  {g.label}
                </h3>
                <ul className="divide-y divide-line">
                  {g.items.map((e) => (
                    <li key={e.organisation + e.role} className="py-4">
                      <p className="font-semibold">{e.role}</p>
                      <p className="text-ink/80">{e.organisation}</p>
                      {e.period && <p className="text-sm text-ink/70">{e.period}</p>}
                      {e.public_note && <p className="text-sm text-ink/70">{e.public_note}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <Container className="flex flex-wrap gap-3 py-16">
        <Button href="/work/">Explore my work <Arrow /></Button>
        <Button href="/speaking/" variant="outline">Speaker biographies</Button>
      </Container>
    </>
  );
}
