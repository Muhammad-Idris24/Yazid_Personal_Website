import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Button, Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found – Yazid Mikail",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/work/", label: "My Work" },
  { href: "/insights/", label: "Insights" },
  { href: "/speaking/", label: "Speaking & Facilitation" },
  { href: "/contact/", label: "Contact" },
];

export default function NotFound() {
  return (
    <section className="border-b border-line">
      <Container className="py-16 sm:py-32">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-4 font-serif text-5xl font-medium sm:text-6xl">Page not found</h1>
        <p className="mt-6 max-w-xl text-base text-ink/80">
          This page doesn’t exist or has moved. If you followed a link from the old website, the article may still be
          being migrated.
        </p>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold uppercase tracking-wider">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex items-center gap-2 hover:text-accent">{l.label} <Arrow /></Link>
            </li>
          ))}
        </ul>
        <div className="mt-10"><Button href="/" >Go to the homepage</Button></div>
      </Container>
    </section>
  );
}
