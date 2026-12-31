"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CHOICES, contactFor, findChoice, mailtoFor, templateFor, type Choice } from "@/lib/enquiry";
import { CopyButton } from "./CopyButton";

/**
 * Enquiry chooser. The address is the single source of truth, so a refresh, a direct visit
 * and the Back button all show the right choice.
 */
export function ContactRoutes({ email }: { email: string }) {
  return (
    <Suspense fallback={<Chooser email={email} current={findChoice(null, null)} />}>
      <FromQuery email={email} />
    </Suspense>
  );
}

function FromQuery({ email }: { email: string }) {
  const q = useSearchParams();
  return <Chooser email={email} current={findChoice(q.get("type"), q.get("topic"))} />;
}

const isGrouped = (c: Choice): c is Extract<Choice, { group: string }> => "group" in c;

function Option({ c, current }: { c: Choice; current: Choice }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line bg-white/60 px-4 py-2.5 text-base hover:border-ink/40 has-[:checked]:border-ink has-[:checked]:bg-white has-[:checked]:font-semibold">
      <input
        type="radio"
        name="enquiry"
        value={c.topic ? `${c.type}-${c.topic}` : c.type}
        checked={c === current}
        onChange={() => window.history.replaceState(null, "", contactFor(c.type, c.topic))}
        className="size-4 shrink-0 accent-[var(--color-accent)]"
      />
      {c.label}
    </label>
  );
}

function Chooser({ email, current }: { email: string; current: Choice }) {
  const grouped = CHOICES.filter(isGrouped);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <fieldset>
        <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/70">What would you like to discuss?</legend>
        <div className="mt-4 flex flex-col gap-2">
          {CHOICES.map((c) => {
            if (!isGrouped(c)) return <Option key={c.label} c={c} current={current} />;
            if (c !== grouped[0]) return null;
            return (
              <div key={c.group} role="group" aria-label={c.group} className="rounded-lg border border-line p-3">
                <p className="px-1 text-base">{c.group}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {grouped.map((g) => <Option key={g.label} c={g} current={current} />)}
                </div>
              </div>
            );
          })}
        </div>
      </fieldset>

      <div className="on-dark flex flex-col rounded-2xl bg-ink p-7 text-ivory sm:p-8 lg:sticky lg:top-24 lg:self-start">
        <div aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{current.label}</p>
          <p className="mt-4 text-sm text-ivory/70">Subject</p>
          <p className="font-serif text-xl">{current.subject}</p>
          <p className="mt-5 text-sm text-ivory/70">Message</p>
          <p className="mt-1 text-ivory/90">{current.message}</p>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={mailtoFor(email, current)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-sm font-semibold text-ink hover:bg-ivory">
            Open email draft
          </a>
          <CopyButton key={current.label} text={templateFor(current)} label="Copy email template" dark className="min-h-11 justify-center" />
        </div>
        <div className="mt-7 border-t border-ivory/15 pt-5">
          <p className="text-sm text-ivory/70">No email app on this device? Copy the template and send it to</p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <a href={`mailto:${email}`} className="font-serif text-lg break-all underline-offset-4 hover:underline">{email}</a>
            <CopyButton text={email} label="Copy address" dark className="px-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
