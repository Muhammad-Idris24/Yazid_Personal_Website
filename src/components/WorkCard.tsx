import Link from "next/link";
import type { Project } from "@/lib/content";
import { Arrow, Tag } from "./ui";

/**
 * Typographic "cover" panels built from each case's own verified facts.
 * No stock or generated imagery: swap for approved photography once rights are cleared.
 */
function CaseVisual({ p }: { p: Project }) {
  switch (p.slug) {
    case "ayemole-ai":
      return (
        <div className="flex h-full flex-col justify-between bg-ink p-6 text-ivory">
          <span aria-hidden className="block size-24 rounded-full bg-gold/90 sm:size-32" />
          <p className="font-serif text-xl leading-snug sm:text-2xl">
            “Will it rain tomorrow?”
            <span className="mt-1 block text-base text-ivory/70">Where? When? How sure?</span>
          </p>
        </div>
      );
    case "crop-mapping": {
      const m = p.metrics;
      return (
        <div className="flex h-full flex-col justify-end gap-3 bg-stone p-6" aria-hidden>
          {m.map((r) => (
            <div key={r.sample} className="grid grid-cols-[4.5rem_1fr] items-center gap-3 text-xs font-semibold uppercase tracking-wider">
              <span>{r.sample}</span>
              <div className="space-y-1">
                <div className="h-2.5 bg-ink" style={{ width: r.accuracy }} />
                <div className="h-2.5 bg-accent/70" style={{ width: r.precision }} />
                <div className="h-2.5 bg-gold" style={{ width: r.recall }} />
              </div>
            </div>
          ))}
          <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-wider text-ink/70">
            Accuracy · Precision · Recall (preliminary)
          </p>
        </div>
      );
    }
    case "katsina-data":
      return (
        <div className="flex h-full flex-col justify-between bg-clay p-6 text-ivory">
          <p className="font-serif text-6xl font-medium sm:text-6xl">30+</p>
          <p className="max-w-xs text-sm text-ivory/85">
            officials, young people, disability representatives and community leaders in one room.
          </p>
        </div>
      );
    case "aycap":
      return (
        <div className="flex h-full flex-col justify-between bg-gold p-6 text-ink">
          <p className="font-serif text-5xl font-medium sm:text-6xl">
            551<span className="text-2xl"> / 54</span>
          </p>
          <p className="max-w-xs text-sm">Young participants / African countries — totals for the whole consultation.</p>
        </div>
      );
    default:
      return (
        <div className="flex h-full items-end bg-ink p-6 text-ivory">
          <p className="font-serif text-2xl">{p.card_title || p.title}</p>
        </div>
      );
  }
}

export function WorkCard({ p, headingLevel = 3 }: { p: Project; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <CaseVisual p={p} />
        <div className="absolute top-3 right-3 flex flex-wrap justify-end gap-1.5">
          {p.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <H className="text-lg font-medium sm:text-xl">
            <Link href={`/work/${p.slug}/`} className="after:absolute after:inset-0 group-hover:text-accent">
              {p.card_title || p.title}
            </Link>
          </H>
          <p className="mt-2 text-ink/80">{p.card_summary}</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink/70">
            {[p.role, p.period].filter(Boolean).join(" · ")}
          </p>
        </div>
        <span aria-hidden className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 group-hover:bg-ink group-hover:text-ivory">
          <Arrow />
        </span>
      </div>
    </article>
  );
}
