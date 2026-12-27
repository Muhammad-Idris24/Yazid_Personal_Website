import Image from "next/image";
import Link from "next/link";
import { getPhoto, type Project } from "@/lib/content";
import { Arrow } from "./ui";

/** Chart panel drawn from the paper's published results, used where no photograph of the work exists. */
function MetricsPanel({ p }: { p: Project }) {
  return (
    <div className="flex h-full flex-col justify-end gap-2.5 bg-stone p-5" aria-hidden>
      {p.metrics.map((r) => (
        <div key={r.sample} className="grid grid-cols-[4rem_1fr] items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-wider">
          <span>{r.sample}</span>
          <div className="space-y-1">
            <div className="h-2 bg-ink" style={{ width: r.accuracy }} />
            <div className="h-2 bg-accent/70" style={{ width: r.precision }} />
            <div className="h-2 bg-gold" style={{ width: r.recall }} />
          </div>
        </div>
      ))}
      <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink/70">Accuracy · Precision · Recall</p>
    </div>
  );
}

export function WorkCard({ p, headingLevel = 3 }: { p: Project; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  const photo = p.photo ? getPhoto(p.photo) : null;
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-stone ring-1 ring-ink/5">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            style={{ objectPosition: photo.position }}
          />
        ) : p.metrics.length > 0 ? (
          <MetricsPanel p={p} />
        ) : (
          <div className="flex h-full items-end bg-ink p-5 text-ivory">
            <p className="font-serif text-lg">{p.card_title || p.title}</p>
          </div>
        )}
      </div>
      <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-accent">{p.tags.slice(0, 2).join(" · ")}</p>
      <H className="mt-1.5 text-lg font-medium leading-snug">
        <Link href={`/work/${p.slug}/`} className="after:absolute after:inset-0 group-hover:text-accent">
          {p.card_title || p.title}
        </Link>
      </H>
      <p className="mt-2 line-clamp-3 text-sm text-ink/80">{p.card_summary}</p>
      <p className="mt-3 text-xs text-ink/65">{[p.role, p.period].filter(Boolean).join(" · ")}</p>
      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-accent">
        Read the case <Arrow />
      </span>
    </article>
  );
}
