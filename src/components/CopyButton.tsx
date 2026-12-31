"use client";

import { useState } from "react";

/** Older browsers and in-app browsers without clipboard access. */
function copyWithSelection(text: string) {
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  const ok = document.execCommand("copy");
  el.remove();
  return ok;
}

/** Copies text to the clipboard and confirms in place (announced to screen readers). */
export function CopyButton({ text, label, className = "", dark = false }: { text: string; label: string; className?: string; dark?: boolean }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  return (
    <button
      type="button"
      onClick={async () => {
        let ok = true;
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          ok = copyWithSelection(text);
        }
        setState(ok ? "done" : "failed");
        setTimeout(() => setState("idle"), 2500);
      }}
      className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 text-sm font-semibold ${dark ? "border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10" : "border-ink/25 bg-white/60 hover:border-ink hover:bg-white"} ${className}`}
    >
      <span aria-live="polite">{state === "done" ? "Copied" : state === "failed" ? "Select the text to copy it" : label}</span>
    </button>
  );
}
