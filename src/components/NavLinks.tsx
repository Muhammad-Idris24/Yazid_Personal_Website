"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; also?: string[] };

/** A section stays marked on its child pages (/work/katsina-data/) and on the pages kept under it (/research/). */
function isCurrent(pathname: string, { href, also = [] }: Item) {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (href === "/") return p === "/";
  return [href, ...also].some((x) => p.startsWith(x));
}

const BUTTON = "inline-flex min-h-11 items-center rounded-lg px-5 font-semibold transition-colors";

export function NavLinks({ items, variant }: { items: Item[]; variant: "desktop" | "mobile" }) {
  const pathname = usePathname() ?? "/";
  return (
    <>
      {items.map((n, i) => {
        const current = isCurrent(pathname, n);
        const aria = current ? "page" : undefined;
        if (i === items.length - 1) {
          return (
            <li key={n.href} className={variant === "mobile" ? "pt-3" : undefined}>
              <Link href={n.href} aria-current={aria} className={`${BUTTON} text-sm text-ivory ${current ? "bg-accent" : "bg-ink hover:bg-accent"}`}>
                {n.label}
              </Link>
            </li>
          );
        }
        return (
          <li key={n.href}>
            {variant === "desktop" ? (
              <Link
                href={n.href}
                aria-current={aria}
                className={`relative block py-2 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:transition-colors ${
                  current ? "font-semibold text-ink after:bg-accent" : "text-ink/75 after:bg-transparent hover:text-ink hover:after:bg-ink/20"
                }`}
              >
                {n.label}
              </Link>
            ) : (
              <Link
                href={n.href}
                aria-current={aria}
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
