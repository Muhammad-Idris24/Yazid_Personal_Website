"use client";

import { useState } from "react";

/** Copies text to the clipboard and confirms in place (announced to screen readers). */
export function CopyButton({ text, label, className = "", dark = false }: { text: string; label: string; className?: string; dark?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          setDone(false);
        }
      }}
      className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 text-sm font-semibold ${dark ? "border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10" : "border-ink/25 bg-white/60 hover:border-ink hover:bg-white"} ${className}`}
    >
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </button>
  );
}
