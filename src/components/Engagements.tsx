import { formatDate, type Event } from "@/lib/content";
import { SmartLink } from "./ui";

/** Rows shown before "See all". */
const FIRST = 3;

/** One appearance: what, for whom, in which role, where and when, with its evidence links. */
function Row({ e }: { e: Event }) {
  const facts = [e.host, e.role, e.location, formatDate(e.date, e.date_precision)].filter(Boolean).join(" · ");
  return (
    <li id={e.anchor || undefined} className="py-6">
      <h3 className="text-lg font-medium sm:text-xl">
        <SmartLink href={e.source_url} className="underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent">{e.title}</SmartLink>
      </h3>
      <p className="mt-1.5 text-sm font-semibold text-ink/75">{facts}</p>
      <p className="mt-2 max-w-3xl text-ink/85">{e.body}</p>
      {e.links.length > 0 && (
        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {e.links.map((l) => (
            <SmartLink key={l.url} href={l.url} className="font-semibold text-accent underline underline-offset-4 hover:text-clay">{l.label}</SmartLink>
          ))}
        </p>
      )}
    </li>
  );
}

/** The first rows, then the rest in place. Every row is in the page's HTML once, so it works without JavaScript. */
export function Engagements({ items, more, fewer }: { items: Event[]; more?: string; fewer?: string }) {
  const first = more ? items.slice(0, FIRST) : items;
  const rest = more ? items.slice(FIRST) : [];
  return (
    <div>
      <ul className="divide-y divide-line border-y border-line">{first.map((e) => <Row key={e.file} e={e} />)}</ul>
      {rest.length > 0 && (
        <details className="group">
          <summary className="mt-6 inline-flex min-h-11 list-none items-center rounded-lg border border-ink/25 bg-white/60 px-5 text-sm font-semibold hover:border-ink hover:bg-white">
            <span className="group-open:hidden">{more}</span>
            <span className="hidden group-open:inline">{fewer}</span>
          </summary>
          <ul className="mt-6 divide-y divide-line border-y border-line">{rest.map((e) => <Row key={e.file} e={e} />)}</ul>
        </details>
      )}
    </div>
  );
}
