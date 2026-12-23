import Link from "next/link";
import type { Settings } from "@/lib/content";
import { NAV, UpRight } from "./Header";
import { Container } from "./ui";

/** Footer main menu mirrors the header menu, in the same order. */
const PRIMARY = [{ href: "/", label: "Home" }, ...NAV];
const MORE = [
  { href: "/research/", label: "Research" },
  { href: "/advisory/", label: "Advisory" },
  { href: "/organisations/", label: "Organisations" },
];

const label = "font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ivory/60";

export function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="on-dark bg-ink text-ivory">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-4 md:py-16">
        <nav aria-label="Footer">
          <h2 className={label}>Menu</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {PRIMARY.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/advisory/"
            className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-lg bg-gold px-4 text-sm font-semibold text-ink hover:bg-ivory"
          >
            Work with me <UpRight />
          </Link>
        </nav>

        <div className="text-sm">
          <h2 className={label}>More</h2>
          <ul className="mt-4 space-y-2.5">
            {MORE.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8 text-sm">
          <div>
            <h2 className={label}>Get in touch</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/contact/" className="hover:text-gold">
                  Contact
                </Link>
              </li>
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`} className="hover:text-gold">
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.linkedin_url && (
                <li>
                  <a href={settings.linkedin_url} rel="me noopener noreferrer" className="hover:text-gold">
                    LinkedIn
                  </a>
                </li>
              )}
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
          <h2 className={label}>Site</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/privacy/" className="hover:text-gold">
                Privacy notice
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-ivory/10 py-6 text-xs text-ivory/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {settings.name}</p>
        <p>{settings.headline}</p>
      </Container>
    </footer>
  );
}
