/** Plain links to the sections of a long page. */
export function JumpNav({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {items.map((x) => (
          <li key={x.href}>
            <a href={x.href} className="inline-flex min-h-10 items-center rounded-full border border-ink/20 bg-white/60 px-4 text-sm font-semibold text-ink/85 hover:border-ink hover:bg-white hover:text-ink">
              {x.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
