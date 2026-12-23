import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/content";
import { CATEGORIES } from "@/lib/enquiry";
import { canonical, showDrafts, withSocial } from "@/lib/site";
import { Container, PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "Contact Yazid Salahudeen Mikail",
  description: "Advisory, board, speaking, research, partnership, company and media enquiries.",
  alternates: canonical("/contact/"),
});

export default function Contact() {
  const s = getSettings();
  const formOn = s.contact_form_enabled;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        intro="Tell me the decision, deadline and who will use the result. The more specific the request, the more useful my reply."
      />
      <Container className="grid gap-14 py-20 lg:grid-cols-[1fr_1.6fr]">
        <aside className="space-y-8">
          <Photo id="portrait-suit-close" caption={false} aspect="aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width: 1024px) 35vw, 100vw" />
          <div>
            <h2 className="text-xl font-medium">What to include</h2>
            <dl className="mt-5 space-y-4 text-sm">
              {CATEGORIES.map((c) => (
                <div key={c.value}>
                  <dt className="font-semibold">{c.label}</dt>
                  <dd className="text-ink/80">{c.prompt}</dd>
                </div>
              ))}
            </dl>
          </div>
          {(s.email || s.linkedin_url) && (
            <div className="border-t border-line pt-6 text-sm">
              <h2 className="font-sans text-xs font-medium tracking-[0.18em] text-ink/70">Direct</h2>
              <ul className="mt-3 space-y-2">
                {s.email && <li><a className="underline" href={`mailto:${s.email}`}>{s.email}</a></li>}
                {s.linkedin_url && <li><a className="underline" href={s.linkedin_url} rel="me noopener noreferrer">LinkedIn</a></li>}
              </ul>
            </div>
          )}
          <p className="text-sm text-ink/80">
            Looking for Nest Africa AI Consult or Ripple Green? See{" "}
            <Link href="/organisations/" className="underline">organisations</Link>.
          </p>
        </aside>

        <div>
          {!formOn && (
            <div className="mb-8 border-l-4 border-gold bg-white/70 p-6">
              <h2 className="text-lg font-medium">The enquiry form is not open yet</h2>
              <p className="mt-2 text-ink/85">
                It will open once message delivery has been set up and tested end to end, so that no enquiry is lost.
                {s.email ? " In the meantime, please write by email." : " Please check back soon."}
              </p>
            </div>
          )}
          {(formOn || showDrafts) && <ContactForm enabled={formOn} />}
        </div>
      </Container>
    </>
  );
}
