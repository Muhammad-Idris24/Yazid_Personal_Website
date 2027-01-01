"use client";

import { useEffect, useState } from "react";

/** Notes in this browser that the article has been counted. False if it already was, or if storage is blocked. */
function markViewed(key: string) {
  try {
    if (localStorage.getItem(key)) return false;
    localStorage.setItem(key, "1");
    return true;
  } catch {
    return false;
  }
}

/** " · 128 views" after the date. Shows nothing until the number arrives, or if it is unavailable. */
export function ViewCount({ slug }: { slug: string }) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let current = true;
    const key = `viewed:${slug}`;
    const isNew = markViewed(key);
    fetch(`/api/views/${slug}/`, { method: isNew ? "POST" : "GET" })
      .then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        if (current) setViews(data.views);
      })
      .catch(() => {
        // Not counted, so let the next visit try again.
        if (isNew) localStorage.removeItem(key);
      });
    return () => { current = false; };
  }, [slug]);

  if (!views) return null;
  return <> · <span className="whitespace-nowrap">{views.toLocaleString("en-GB")} {views === 1 ? "view" : "views"}</span></>;
}
