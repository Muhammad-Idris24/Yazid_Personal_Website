"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, mailtoFor, type Category } from "@/lib/enquiry";
import { CopyButton } from "./CopyButton";

/**
 * Enquiry chooser. /contact/?type=<value> arrives with that choice already made.
 * Opens the visitor's email app with the subject and prompts; the address and prompt can also be copied.
 */
const isCategory = (t: string | null): t is Category => !!t && CATEGORIES.some((c) => c.value === t);

export function ContactRoutes({ email }: { email: string }) {
  return (
    <Suspense fallback={<Chooser email={email} initial="advisory" />}>
      <FromQuery email={email} />
    </Suspense>
  );
}

function FromQuery({ email }: { email: string }) {
  const t = useSearchParams().get("type");
  return <Chooser email={email} initial={isCategory(t) ? t : "advisory"} />;
}

function Chooser({ email, initial }: { email: string; initial: Category }) {
  const [picked, setType] = useState<Category | null>(null);
  const type = picked ?? initial;

  const current = CATEGORIES.find((c) => c.value === type)!;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <fieldset>
        <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/70">What would you like to discuss?</legend>
        <div className="mt-4 flex flex-col gap-2">
          {CATEGORIES.map((c) => (
            <label
              key={c.value}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line bg-white/60 px-4 py-2.5 text-base hover:border-ink/40 has-[:checked]:border-ink has-[:checked]:bg-white has-[:checked]:font-semibold"
            >
              <input
                type="radio"
                name="type"
                value={c.value}
                checked={type === c.value}
                onChange={() => {
                  setType(c.value);
                  history.replaceState(null, "", `?type=${c.value}`);
                }}
                className="size-4 accent-[var(--color-accent)]"
              />
              {c.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col rounded-2xl bg-ink p-7 text-ivory sm:p-8 lg:sticky lg:top-24 lg:self-start" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{current.label}</p>
        <p className="mt-4 text-sm text-ivory/70">Subject</p>
        <p className="font-serif text-xl">{current.subject}</p>
        <p className="mt-5 text-sm text-ivory/70">It helps if you tell me</p>
        <p className="mt-1 text-ivory/90">{current.prompt}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={mailtoFor(email, type)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-sm font-semibold text-ink hover:bg-ivory">
            Write an email
          </a>
          <CopyButton text={current.prompt} label="Copy the prompt" dark />
        </div>
        <div className="mt-7 border-t border-ivory/15 pt-5">
          <p className="text-sm text-ivory/70">Or write to</p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <a href={`mailto:${email}`} className="font-serif text-lg break-all underline-offset-4 hover:underline">{email}</a>
            <CopyButton text={email} label="Copy address" dark className="min-h-9 px-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
