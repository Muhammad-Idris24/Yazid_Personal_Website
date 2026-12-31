import Link from "next/link";
import type { ReactNode } from "react";
import { paragraphs, renderInline } from "@/lib/markdown";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[80rem] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

type BtnProps = { href: string; children: ReactNode; variant?: "gold" | "dark" | "outline" | "outline-light"; className?: string };
export function Button({ href, children, variant = "dark", className = "" }: BtnProps) {
  const styles = {
    gold: "bg-gold text-ink hover:bg-ivory",
    dark: "bg-ink text-ivory hover:bg-accent",
    outline: "border border-ink/25 bg-white/60 text-ink hover:border-ink hover:bg-white",
    "outline-light": "border border-ivory/40 text-ivory hover:bg-ivory hover:text-ink",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] ${light ? "text-ivory/75" : "text-ink/75"}`}>
      <span aria-hidden className={`inline-block h-px w-7 ${light ? "bg-ivory/50" : "bg-ink/50"}`} />
      {children}
    </p>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-ivory/90 px-2.5 py-1 text-[0.7rem] font-semibold text-ink ring-1 ring-ink/10 backdrop-blur">
      {children}
    </span>
  );
}

export function Paras({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {paragraphs(text).map((p, i) => (
        <p key={i} className={className}>
          {p}
        </p>
      ))}
    </>
  );
}

/** Paragraphs that may hold inline Markdown: links, bold and italics. */
export function RichParas({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {paragraphs(text).map((p, i) => (
        <p key={i} className={`rich ${className}`} dangerouslySetInnerHTML={{ __html: renderInline(p) }} />
      ))}
    </>
  );
}

const TEXT_LINK = "inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-clay";

/** Small arrow link. Site paths use the router; full addresses open directly. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <SmartLink href={href} className={`${TEXT_LINK} ${className}`}>
      {children} <Arrow />
    </SmartLink>
  );
}

export function SmartLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <a href={href} rel="noopener noreferrer" className={className}>{children}</a>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="border-b border-line">
      <Container className="grid gap-8 pt-10 pb-10 sm:pt-14 sm:pb-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-10">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="text-4xl [p+&]:mt-5 font-medium sm:text-5xl lg:text-6xl">{title}</h1>
        </div>
        {(intro || children) && (
          <div className="lg:pb-2">
            {intro && <div className="space-y-4 text-base text-ink/80 sm:text-lg"><Paras text={intro} /></div>}
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
