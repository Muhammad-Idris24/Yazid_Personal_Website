import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/content";
import { CATEGORIES, mailtoFor } from "@/lib/enquiry";
import { canonical, withSocial } from "@/lib/site";
import { Container, PageHero } from "@/components/ui";
import { UpRight } from "@/components/Header";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = withSocial({
  title: "Contact Yazid Salahudeen Mikail",
  description: "Email or LinkedIn for advisory, board, speaking, research, partnership, company and media enquiries.",
  alternates: canonical("/contact/"),
});

function MailIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1.01 1.84-2.08 3.8-2.08 4.06 0 4.82 2.67 4.82 6.15V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21h-4V9.75Z" />
    </svg>
  );
}

export default function Contact() {
  const s = getSettings();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        intro="Email is the best way to reach me. Tell me the decision, deadline and who will use the result — the more specific the request, the more useful my reply."
      />

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <div className="grid gap-5 sm:grid-cols-2">
            {s.email && (
              <a
                href={mailtoFor(s.email)}
                className="group flex flex-col justify-between rounded-xl bg-ink p-7 text-ivory transition-colors hover:bg-ink-900"
              >
                <span className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ivory/70">
                  <MailIcon /> Email
                </span>
                <span className="mt-8 block break-all font-serif text-xl sm:text-2xl">{s.email}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                  Write an email <UpRight />
                </span>
              </a>
            )}
            {s.linkedin_url && (
              <a
                href={s.linkedin_url}
                rel="me noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-line bg-white/70 p-7 transition-colors hover:border-ink/40"
              >
                <span className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink/70">
                  <LinkedInIcon /> LinkedIn
                </span>
                <span className="mt-8 block font-serif text-xl sm:text-2xl">Yazid S. Mikail</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Connect or send a message <UpRight />
                </span>
              </a>
            )}
          </div>

          {s.email && (
            <section aria-labelledby="topics" className="mt-14">
              <h2 id="topics" className="text-xl font-medium sm:text-2xl">Start with the right subject</h2>
              <p className="mt-2 text-ink/80">
                Choose a topic to open an email with a subject line and the details that help me reply quickly.
              </p>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-2">
                {CATEGORIES.map((c) => (
                  <li key={c.value} className="bg-ivory">
                    <a href={mailtoFor(s.email, c.value)} className="group block h-full p-5 hover:bg-white">
                      <span className="flex items-center justify-between gap-3 font-semibold">
                        {c.label}
                        <span className="text-accent opacity-60 transition-opacity group-hover:opacity-100"><UpRight /></span>
                      </span>
                      <span className="mt-1 block text-sm text-ink/75">{c.prompt}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Photo id="portrait-suit-close" caption={false} aspect="aspect-[4/5]" className="max-w-sm" sizes="(min-width: 1024px) 24rem, 100vw" />
          <div className="max-w-sm space-y-3 text-sm text-ink/80">
            {s.show_location && s.location && (
              <p>
                <span className="font-semibold text-ink">Based in</span> {s.location}
                {s.working_languages ? ` · works in ${s.working_languages}` : ""}
              </p>
            )}
            <p>
              Looking for Nest Africa AI Consult or Ripple Green? See{" "}
              <Link href="/organisations/" className="underline underline-offset-4">organisations</Link>.
            </p>
          </div>
        </aside>
      </Container>
    </>
  );
}
