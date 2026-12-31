import type { Metadata } from "next";
import { getServices } from "@/lib/content";
import { contactFor } from "@/lib/enquiry";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero, Paras, RichParas, TextLink } from "@/components/ui";
import { JumpNav } from "@/components/JumpNav";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "AI Consulting, Strategy Retreats & Workshops – Yazid Mikail",
  description: "Hire me for AI adoption, climate and SDG programme design, leadership retreats, founder mentoring or independent grant reviews in Nigeria and online.",
  alternates: canonical("/services/"),
});

type ServicesContent = ReturnType<typeof getServices>;

/** Session formats and method, shown directly beneath the retreat service. */
function Retreats({ sv }: { sv: ServicesContent }) {
  return (
    <div className="mt-12 grid gap-12 border-t border-line pt-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
      <Photo id="workshop-facilitation" aspect="aspect-[4/3]" sizes="(min-width: 1024px) 35vw, 100vw" />
      <div className="min-w-0">
        <h3 className="text-xl font-medium sm:text-2xl">Choose a format</h3>
        <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="Session formats">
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

        <h3 className="mt-10 text-xl font-medium sm:text-2xl">How I facilitate a strategy retreat</h3>
        <ol className="mt-5 grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-3">
          {sv.process.map((p) => (
            <li key={p.step} className="bg-ivory p-5">
              <p className="font-semibold">{p.step}</p>
              <p className="mt-2 text-sm text-ink/80">{p.body}</p>
            </li>
          ))}
        </ol>
        {sv.question && (
          <figure className="mt-8 border-l-4 border-gold pl-5">
            <figcaption className="text-sm font-semibold text-ink/75">One question I bring to the room</figcaption>
            <blockquote className="mt-2 font-serif text-xl leading-snug sm:text-2xl">{sv.question}</blockquote>
            {sv.question_note && <p className="mt-3 text-ink/80">{sv.question_note}</p>}
          </figure>
        )}
      </div>
    </div>
  );
}

export default function Services() {
  const sv = getServices();
  return (
    <>
      <PageHero title="How we can work together" intro={sv.intro} />
      <div className="border-b border-line bg-stone">
        <Container className="py-5">
          <JumpNav label="Services" items={sv.services.map((x) => ({ href: `#${x.id}`, label: x.nav }))} />
        </Container>
      </div>

      {sv.services.map((x, i) => {
        const lead = i === 0; // the first service is the main offer
        return (
          <section
            key={x.id}
            id={x.id}
            aria-labelledby={`${x.id}-h`}
            className={lead ? "on-dark bg-ink py-14 text-ivory sm:py-20" : `border-b border-line py-12 sm:py-16 ${i % 2 ? "" : "bg-white/40"}`}
          >
            <Container>
              <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
                <div>
                  <h2 id={`${x.id}-h`} className={`font-medium ${lead ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}>{x.title}</h2>
                  {x.question && (
                    <p className={`mt-6 border-l-4 border-gold pl-5 text-left font-serif text-xl leading-snug italic ${lead ? "text-ivory/90" : "text-ink/85"}`}>{x.question}</p>
                  )}
                </div>
                <div>
                  <div className={`space-y-4 ${lead ? "text-ivory/90 sm:text-lg" : "text-ink/90"}`}><RichParas text={x.body} /></div>
                  <p className={`mt-6 rounded-xl p-5 sm:p-6 ${lead ? "bg-ivory/10" : "bg-stone"}`}>
                    <strong className="font-semibold">What you take away</strong> — {x.takeaway}
                  </p>
                  {x.after && <p className="mt-5 text-ink/90">{x.after}</p>}
                  <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <Button href={x.cta_href} variant={lead ? "gold" : "dark"}>{x.cta} <Arrow /></Button>
                    {x.more && <TextLink href={x.more_href} className={lead ? "!text-gold hover:!text-ivory" : ""}>{x.more}</TextLink>}
                  </div>
                </div>
              </div>
              {x.id === "retreats" && <Retreats sv={sv} />}
            </Container>
          </section>
        );
      })}

      <section aria-labelledby="fees" className="py-14 sm:py-16">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <h2 id="fees" className="text-3xl font-medium sm:text-4xl">How do fees work?</h2>
          <div>
            <div className="space-y-4 text-ink/90 sm:text-lg"><Paras text={sv.fees} /></div>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href={contactFor("advisory")}>Send me a brief <Arrow /></Button>
              <TextLink href={contactFor("speaking")}>Invite me to speak</TextLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
