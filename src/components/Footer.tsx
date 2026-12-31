import Link from "next/link";
import type { Settings } from "@/lib/content";
import { NAV, UpRight } from "./Header";
import { Container } from "./ui";

const MORE = [
  { href: "/research/", label: "Research & Publications" },
  { href: "/organisations/", label: "Organisations" },
  { href: "/privacy/", label: "Privacy" },
];

const label = "font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ivory/60";

export function Footer({ settings }: { settings: Settings }) {
  const social = [
    { href: settings.linkedin_url, label: "LinkedIn" },
    { href: settings.x_url, label: "X (Twitter)" },
    { href: settings.instagram_url, label: "Instagram" },
  ].filter((x) => x.href);
  return (
    <footer className="on-dark border-t-4 border-gold bg-ink-900 text-ivory">
      <Container className="grid gap-10 py-10 sm:grid-cols-2 md:grid-cols-3 md:py-12">
        <nav aria-label="Footer">
          <h2 className={label}>Menu</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-2 border-t border-ivory/15 pt-4 text-xs text-ivory/75">
            {MORE.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-8 text-sm">
          <div>
            <h2 className={label}>Email and social</h2>
            <ul className="mt-4 space-y-2.5">
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`} className="hover:text-gold">
                    {settings.email}
                  </a>
                </li>
              )}
              {social.map((x) => (
                <li key={x.href}>
                  <a href={x.href} rel="me noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gold">
                    {x.label} <UpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {settings.show_location && settings.location && (
            <div>
              <h2 className={label}>Based in</h2>
              <p className="mt-4">{settings.location}</p>
            </div>
          )}
        </div>

        <div className="text-sm">
          <h2 className={label}>Get in touch</h2>
          <p className="mt-4 max-w-xs text-ivory/80">Consulting, workshops and retreats, speaking and research collaborations.</p>
          <Link href="/contact/" className="mt-5 inline-flex items-center gap-2 font-semibold text-gold hover:text-ivory">Start a conversation <UpRight /></Link>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-ivory/10 py-6 text-xs text-ivory/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {settings.name}</p>
        <p>{settings.headline}</p>
      </Container>
    </footer>
  );
}
