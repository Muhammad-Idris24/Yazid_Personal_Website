import Link from "next/link";
import { Container } from "./ui";

export const NAV = [
  { href: "/about/", label: "About" },
  { href: "/expertise/", label: "Expertise" },
  { href: "/work/", label: "Work" },
  { href: "/speaking/", label: "Speaking" },
  { href: "/insights/", label: "Insights" },
  { href: "/contact/", label: "Contact" },
];

const MORE = [
  { href: "/research/", label: "Research" },
  { href: "/organisations/", label: "Organisations" },
];

export function UpRight() {
  return (
    <svg aria-hidden width="12" height="12" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M4 12L12 4M6 4h6v6" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Header({ name }: { name: string }) {
  const words = name.split(" ");
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/90 backdrop-blur-md supports-[backdrop-filter]:bg-ivory/80">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link href="/" className="font-serif text-lg font-medium whitespace-nowrap tracking-tight sm:text-xl">
          {words[0]} <span className="hidden sm:inline">{words.slice(1, -1).join(" ")} </span>
          {words.at(-1)}
          <span className="sr-only"> — home</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="py-2 text-ink/80 hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/advisory/"
            className="hidden min-h-11 shrink-0 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold whitespace-nowrap text-ivory hover:bg-accent sm:inline-flex"
          >
            Work with me <UpRight />
          </Link>

          {/* No-JS mobile menu */}
          <details className="group lg:hidden">
            <summary className="grid size-11 place-items-center rounded-lg border border-ink/20" aria-label="Open menu">
              <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" className="group-open:hidden">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" className="hidden group-open:block">
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </summary>
            <nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-ivory shadow-sm">
              <Container>
                <ul className="flex flex-col py-3 text-base font-medium">
                  {[...NAV, ...MORE].map((n) => (
                    <li key={n.href}>
                      <Link href={n.href} className="block py-2 hover:text-accent">
                        {n.label}
                      </Link>
                    </li>
                  ))}
                  <li className="pt-3">
                    <Link href="/advisory/" className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-ivory">
                      Work with me <UpRight />
                    </Link>
                  </li>
                </ul>
              </Container>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
