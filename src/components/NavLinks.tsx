"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

/** A section stays marked on its child pages, e.g. /work/katsina-data/ marks Work. */
function isCurrent(pathname: string, href: string) {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (href === "/") return p === "/";
  return p.startsWith(href);
}

export function NavLinks({ items, variant }: { items: Item[]; variant: "desktop" | "mobile" }) {
  const pathname = usePathname() ?? "/";
  return (
    <>
      {items.map((n) => {
        const current = isCurrent(pathname, n.href);
        return (
          <li key={n.href}>
            {variant === "desktop" ? (
              <Link
                href={n.href}
                aria-current={current ? "page" : undefined}
                className={`relative block py-2 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:transition-colors ${
                  current ? "font-semibold text-ink after:bg-accent" : "text-ink/75 after:bg-transparent hover:text-ink hover:after:bg-ink/20"
                }`}
              >
                {n.label}
              </Link>
            ) : (
              <Link
                href={n.href}
                aria-current={current ? "page" : undefined}
                className={`-mx-3 flex items-center justify-between rounded-lg border-l-[3px] px-3 py-2.5 ${
                  current ? "border-accent bg-stone font-semibold text-ink" : "border-transparent hover:text-accent"
                }`}
              >
                {n.label}
                {current && <span className="text-xs font-semibold uppercase tracking-wider text-accent">You are here</span>}
              </Link>
            )}
          </li>
        );
      })}
    </>
  );
}
