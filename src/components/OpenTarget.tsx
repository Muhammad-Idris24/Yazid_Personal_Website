"use client";

import { useEffect } from "react";

/** A link such as /speaking/#berlin may point inside a collapsed list: open the list, then scroll to the row. */
export function OpenTarget() {
  useEffect(() => {
    const reveal = () => {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      const closed = target?.closest("details:not([open])");
      if (!target || !closed) return;
      closed.setAttribute("open", "");
      target.scrollIntoView();
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return null;
}
