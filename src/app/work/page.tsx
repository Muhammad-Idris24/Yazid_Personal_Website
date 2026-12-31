import type { Metadata } from "next";
import { getWork } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Arrow, Button, Container, PageHero, Paras, RichParas, SmartLink, TextLink } from "@/components/ui";
import { JumpNav } from "@/components/JumpNav";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "AI, Climate Policy & Enterprise Support – Yazid Mikail",
  description: "Explore my work with iDICE, Women-in-WACREN and Intellecap, my contributions to climate policy from COP27 to COP31 and my work on public data.",
  alternates: canonical("/work/"),
});

export default function Work() {
  const w = getWork();
  return (
    <>
      <PageHero title="My work" intro={w.intro} />
      <div className="border-b border-line bg-stone">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-4 py-5">
          <JumpNav label="My work by sector" items={w.sections.map((x) => ({ href: `#${x.id}`, label: x.nav }))} />
          <TextLink href="/research/">Research & Publications</TextLink>
        </Container>
      </div>

      {w.sections.map((x, i) => (
        <section key={x.id} id={x.id} aria-labelledby={`${x.id}-h`} className={`py-12 sm:py-16 ${i ? "border-t border-line" : ""} ${i % 2 ? "bg-white/40" : ""}`}>
          <Container className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
            <div>
              <h2 id={`${x.id}-h`} className="text-3xl font-medium sm:text-4xl">{x.title}</h2>
              {x.intro && <div className="mt-5 space-y-4 text-ink/85"><Paras text={x.intro} /></div>}
              {x.photo && <Photo id={x.photo} aspect="aspect-[3/2]" className="mt-7" sizes="(min-width: 1024px) 35vw, 100vw" />}
            </div>
            <div>
              <ul className="divide-y divide-line border-y border-line">
                {x.entries.map((e) => (
                  <li key={e.title} className="py-6">
                    <h3 className="text-lg font-medium sm:text-xl">
                      {e.href ? <SmartLink href={e.href} className="underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent">{e.title}</SmartLink> : e.title}
                    </h3>
                    {e.role && <p className="mt-1.5 text-sm font-semibold text-ink/75">{e.role}</p>}
                    <div className="mt-2 text-ink/85"><RichParas text={e.body} /></div>
                  </li>
                ))}
              </ul>
              <Button href={x.cta_href} variant="outline" className="mt-7">{x.cta} <Arrow /></Button>
            </div>
          </Container>
        </section>
      ))}
    </>
  );
}
