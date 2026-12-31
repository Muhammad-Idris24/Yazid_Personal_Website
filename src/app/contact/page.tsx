import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Container, PageHero } from "@/components/ui";
import { UpRight } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { ContactRoutes } from "@/components/ContactRoutes";

export const metadata: Metadata = withSocial({
  title: "Contact Yazid Mikail – Consulting, Workshops & Speaking",
  description: "Ask about availability and fees for a consulting assignment, training session, leadership retreat, speaking engagement or research collaboration.",
  alternates: canonical("/contact/"),
});

const INTRO = `You don’t need a finished proposal to reach out. Tell me a little about your organisation, what you’re trying to achieve and when you need help. If you already have terms of reference or an event brief, attach them when your email opens.

For paid assignments, I’ll suggest a scope and fee once I understand the work. If you have a budget range, feel free to include it.

I’m based in Kaduna, Nigeria (UTC+1), and work across time zones. For an event, please include your city or time zone.`;

export default function Contact() {
  const s = getSettings();
  const social = [
    { href: s.linkedin_url, label: "LinkedIn", note: "Connect or send a message" },
    { href: s.x_url, label: "X (Twitter)", note: "@yazeed_mikail" },
    { href: s.instagram_url, label: "Instagram", note: "@yazeed_mikail" },
  ].filter((x) => x.href);

  return (
    <>
      <PageHero title="What are you working on?" intro={INTRO}>
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold">
          {s.email && <a href={`mailto:${s.email}`} className="text-accent underline underline-offset-4 hover:text-clay">{s.email}</a>}
          {s.email && s.linkedin_url && <span aria-hidden>·</span>}
          {s.linkedin_url && <a href={s.linkedin_url} rel="me noopener noreferrer" className="text-accent underline underline-offset-4 hover:text-clay">LinkedIn</a>}
        </p>
      </PageHero>

      <Container className="py-12 sm:py-14">
        {s.email && <ContactRoutes email={s.email} />}
      </Container>

      <section aria-labelledby="elsewhere" className="border-t border-line bg-white/40 py-12">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div>
            <h2 id="elsewhere" className="text-2xl font-medium sm:text-3xl">Elsewhere</h2>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-3">
              {social.map((x) => (
                <li key={x.href} className="bg-ivory">
                  <a href={x.href} rel="me noopener noreferrer" className="group block h-full p-5 hover:bg-white">
                    <span className="flex items-center justify-between font-semibold">
                      {x.label} <span className="text-accent"><UpRight /></span>
                    </span>
                    <span className="mt-1 block text-sm text-ink/75">{x.note}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-2 text-sm text-ink/80">
              {s.location && <p><span className="font-semibold text-ink">Based in</span> {s.location} · works in {s.working_languages}</p>}
              <p>
                Looking for Nest Africa AI Consult or Ripple Green? See{" "}
                <Link href="/organisations/" className="underline underline-offset-4">organisations</Link>.
              </p>
            </div>
          </div>
          <Photo id="portrait-suit-close" caption={false} aspect="aspect-[4/5]" className="w-full max-w-xs lg:justify-self-end" sizes="20rem" />
        </Container>
      </section>
    </>
  );
}
