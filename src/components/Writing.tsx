"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export type WritingItem = {
  href: string;
  title: string;
  teaser: string;
  cover: string;
  topic: string;
  date: string;
  sort: string;
  /** Set for writing published elsewhere, e.g. "Read on LinkedIn". */
  external?: string;
};
type Topics = Record<string, string>;

/** Topic filters. The choice lives in the address (/insights/?topic=people), so it can be linked to. */
export function FilteredWriting({ items, topics }: { items: WritingItem[]; topics: Topics }) {
  const asked = useSearchParams().get("topic") ?? "";
  return <WritingList items={items} topics={topics} active={asked in topics ? asked : ""} />;
}

export function WritingList({ items, topics, active = "" }: { items: WritingItem[]; topics: Topics; active?: string }) {
  const shown = active ? items.filter((x) => x.topic === active) : items;
  return (
    <>
      <nav aria-label="Filter by topic">
        <ul className="flex flex-wrap gap-2">
          {[["", "All writing"], ...Object.entries(topics)].map(([k, label]) => (
            <li key={k}>
              <Link
                href={k ? `/insights/?topic=${k}` : "/insights/"}
                scroll={false}
                aria-current={active === k ? "true" : undefined}
                className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold ${
                  active === k ? "border-ink bg-ink text-ivory" : "border-ink/20 bg-white/60 text-ink/85 hover:border-ink hover:bg-white"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {shown.length === 0 ? (
        <p className="mt-10 text-ink/80">I haven’t published anything under {topics[active]} yet. <Link href="/insights/" className="text-accent underline underline-offset-4">See all writing</Link>.</p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {shown.map((p) => <li key={p.href}><Entry p={p} topics={topics} /></li>)}
        </ul>
      )}
    </>
  );
}

function Entry({ p, topics }: { p: WritingItem; topics: Topics }) {
  const className = "group grid grid-cols-[6.5rem_1fr] gap-4 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6";
  const inner = (
    <>
      <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-stone ring-1 ring-ink/5">
        {p.cover ? (
          <Image src={p.cover} alt="" fill sizes="(min-width: 640px) 11rem, 6.5rem" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        ) : (
          <span aria-hidden className="grid h-full place-items-center font-serif text-2xl text-ink/30">YSM</span>
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-ink/70">{p.date} · {topics[p.topic]}</span>
        <span className="mt-1.5 block font-serif text-lg leading-snug font-medium group-hover:text-accent sm:text-xl">{p.title}</span>
        <span className="body-text mt-1.5 line-clamp-2 block text-ink/80 max-sm:hidden">{p.teaser}</span>
        {p.external && <span className="mt-2 block text-sm font-semibold text-accent">{p.external}</span>}
      </span>
    </>
  );
  return p.external ? (
    <a href={p.href} rel="noopener noreferrer" className={className}>{inner}</a>
  ) : (
    <Link href={p.href} className={className}>{inner}</Link>
  );
}
