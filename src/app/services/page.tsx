import type { Metadata } from "next";
import Link from "next/link";
import { getAdvisory, getServices } from "@/lib/content";
import { contactFor, type Category } from "@/lib/enquiry";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = withSocial({
  title: "Strategy, Workshops and AI Advice — Yazid Salahudeen Mikail",
  description: "Organisational strategy, facilitated workshops and retreats, and advice on AI, climate resilience and public policy for public institutions, development organisations and founders.",
  alternates: canonical("/services/"),
});

export default function Services() {
  const sv = getServices();
  const adv = getAdvisory();

  return (
    <>
      <PageHero eyebrow="Services" title="How I work with organisations" intro={sv.intro}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={contactFor("advisory")}>Discuss a consulting assignment <Arrow /></Button>
          <Button href={contactFor("facilitation")} variant="outline">Plan a workshop or retreat <Arrow /></Button>
        </div>
      </PageHero>

      {/* THREE SERVICES, EACH PAIRED WITH A PAST ASSIGNMENT */}
      <Container className="py-12 sm:py-14">
        <ol className="divide-y divide-line border-y border-line">
          {sv.services.map((x, i) => (
            <li key={x.id} id={x.id} className="grid scroll-mt-24 gap-6 py-10 lg:grid-cols-[4rem_1fr_1.3fr] lg:gap-10">
              <span aria-hidden className="font-serif text-3xl text-accent">0{i + 1}</span>
              <div>
                <h2 className="text-2xl font-medium">{x.title}</h2>
                <p className="mt-3 text-ink/85">{x.body}</p>
              </div>
              <div>
                {x.example && (
                  <>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70">From past work</p>
                    <p className="mt-2 text-ink/85">{x.example}</p>
                  </>
                )}
                <Link href={contactFor(x.type as Category)} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-clay">
                  {x.cta} <Arrow />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      {/* RETREATS AND WORKSHOPS */}
      <section aria-labelledby="retreats" className="border-t border-line bg-white/40 py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
          <div>
            <Eyebrow>Strategy retreats and workshops</Eyebrow>
            <h2 id="retreats" className="mt-4 text-3xl font-medium sm:text-4xl">Agree what can wait</h2>
            <p className="mt-5 text-ink/85">{sv.retreat_intro}</p>
            <Photo id="workshop-facilitation" aspect="aspect-[4/3]" className="mt-8" sizes="(min-width: 1024px) 35vw, 100vw" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xl font-medium">Choose a format</h3>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-ink text-xs uppercase tracking-[0.14em] text-ink/70">
                    <th scope="col" className="py-3 pr-4 font-semibold">Format</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">When it helps</th>
                    <th scope="col" className="py-3 font-semibold">What we can produce</th>
                  </tr>
                </thead>
                <tbody>
                  {sv.formats.map((f) => (
                    <tr key={f.format} className="border-b border-line align-top">
                      <th scope="row" className="py-4 pr-4 font-semibold">{f.format}</th>
                      <td className="py-4 pr-4 text-ink/85">{f.when}</td>
                      <td className="py-4 text-ink/85">{f.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-8 text-xl font-medium">How I facilitate a strategy retreat</h3>
            <ol className="mt-6 grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-3">
              {sv.process.map((p) => (
                <li key={p.step} className="bg-ivory p-5">
                  <p className="font-semibold">{p.step}</p>
                  <p className="mt-2 text-sm text-ink/80">{p.body}</p>
                </li>
              ))}
            </ol>

            {sv.question && (
              <figure className="mt-8 border-l-4 border-gold pl-5">
                <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70">One question I bring to the room</figcaption>
                <blockquote className="mt-3 font-serif text-xl leading-snug sm:text-2xl">{sv.question}</blockquote>
                {sv.question_note && <p className="mt-3 text-ink/80">{sv.question_note}</p>}
              </figure>
            )}
            <div className="mt-10">
              <Button href={contactFor("facilitation")}>Plan a workshop or retreat <Arrow /></Button>
            </div>
          </div>
        </Container>
      </section>

      {/* SPECIALIST ADVICE */}
      <section aria-labelledby="advice" className="py-14 sm:py-16">
        <Container>
          <SectionHeading id="advice" eyebrow="AI, climate and policy advice" title="Specialist reviews and advice" intro={adv.intro} />
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-2 xl:grid-cols-3">
            {adv.services.map((x) => (
              <li key={x.title} className="flex flex-col bg-ivory p-7">
                <h3 className="text-lg font-medium">{x.title}</h3>
                <p className="mt-3 flex-1 text-ink/80">{x.body}</p>
                {x.outputs && <p className="mt-4 text-sm"><span className="font-semibold">Typical outputs:</span> <span className="text-ink/80">{x.outputs}</span></p>}
              </li>
            ))}
            <li className="flex flex-col justify-between bg-stone p-7">
              <p className="text-ink/85">{adv.how_we_work}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link href={contactFor("advisory")} className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-clay">Discuss a brief <Arrow /></Link>
                <Link href="/expertise/" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-clay">Areas of expertise <Arrow /></Link>
              </div>
            </li>
          </ul>
        </Container>
      </section>

      {/* OTHER ROUTES */}
      <section aria-labelledby="other" className="border-t border-line bg-stone py-12">
        <Container className="grid gap-8 md:grid-cols-3">
          <h2 id="other" className="text-2xl font-medium">Looking for something else?</h2>
          <p className="text-ink/85">
            For keynotes, panels and interviews, see{" "}
            <Link href="/speaking/" className="underline underline-offset-4 hover:text-accent">speaking</Link>. For a research partnership, see{" "}
            <Link href="/research/" className="underline underline-offset-4 hover:text-accent">research</Link>.
          </p>
          <p className="text-ink/85">
            If the work needs a full delivery team, I can introduce{" "}
            <Link href="/organisations/" className="underline underline-offset-4 hover:text-accent">Nest Africa AI Consult</Link>.
          </p>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading id="faq" eyebrow="Working together" title="Frequently asked questions" />
          <Faq items={sv.faq} />
        </Container>
      </section>
    </>
  );
}
