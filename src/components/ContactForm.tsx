"use client";

import { useId, useState, type FormEvent } from "react";
import { CATEGORIES, MESSAGE_MAX, enquirySchema } from "@/lib/enquiry";

type Errors = Partial<Record<"name" | "email" | "category" | "message" | "organisation" | "form", string>>;

export function ContactForm({ enabled }: { enabled: boolean }) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [category, setCategory] = useState("");
  const [count, setCount] = useState(0);
  const prompt = CATEGORIES.find((c) => c.value === category)?.prompt;

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (!enabled) return;
    const form = ev.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const i of parsed.error.issues) next[String(i.path[0]) as keyof Errors] ??= i.message;
      setErrors(next);
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    setErrors({});
    setState("sending");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 202 && body.ok) {
        setState("sent");
        form.reset();
        return;
      }
      setErrors({ ...(body.fields ?? {}), form: body.error ?? "Your message could not be sent. Please try again later." });
    } catch {
      setErrors({ form: "Your message could not be sent. Check your connection and try again." });
    }
    setState("idle");
  }

  if (state === "sent") {
    return (
      <div role="status" className="border-l-4 border-accent bg-stone p-6">
        <h2 className="text-xl font-medium">Thank you — your message has been received.</h2>
        <p className="mt-2">I read every enquiry and will reply to the email address you gave.</p>
      </div>
    );
  }

  const field = "mt-1.5 block w-full min-h-12 border border-ink/30 bg-white px-3.5 py-2.5 text-base text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent aria-[invalid=true]:border-clay";
  const label = "block text-sm font-semibold";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-sm font-semibold text-clay">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6" aria-describedby={errors.form ? `${id}-form-err` : undefined}>
      {errors.form && (
        <p id={`${id}-form-err`} role="alert" className="border-l-4 border-clay bg-white p-4 font-semibold text-clay">
          {errors.form}
        </p>
      )}
      <fieldset disabled={!enabled || state === "sending"} className="space-y-6 disabled:opacity-70">
        <legend className="sr-only">Enquiry details</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className={label}>Name <span aria-hidden>*</span></label>
            <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={120} className={field} {...a11y("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor={`${id}-email`} className={label}>Email for my reply <span aria-hidden>*</span></label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} className={field} {...a11y("email")} />
            {err("email")}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-category`} className={label}>What is it about? <span aria-hidden>*</span></label>
            <select
              id={`${id}-category`}
              name="category"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={field}
              {...a11y("category")}
            >
              <option value="">Choose a category</option>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            {err("category")}
          </div>
          <div>
            <label htmlFor={`${id}-org`} className={label}>Organisation <span className="font-normal text-ink/70">(optional)</span></label>
            <input id={`${id}-org`} name="organisation" autoComplete="organization" maxLength={160} className={field} />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-message`} className={label}>Message <span aria-hidden>*</span></label>
          <p id={`${id}-prompt`} className="mt-1 text-sm text-ink/75" aria-live="polite">
            {prompt ?? "Tell me the decision, deadline and who will use the result."}
          </p>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={8}
            maxLength={MESSAGE_MAX}
            onChange={(e) => setCount(e.target.value.length)}
            className={field}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={[`${id}-prompt`, `${id}-count`, errors.message ? `${id}-message-err` : ""].filter(Boolean).join(" ")}
          />
          <p id={`${id}-count`} className="mt-1 text-right text-xs text-ink/70">
            {count.toLocaleString("en-GB")} / {MESSAGE_MAX.toLocaleString("en-GB")} characters
          </p>
          {err("message")}
        </div>
        {/* Honeypot — hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-website`}>Leave this field empty</label>
          <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <p className="text-sm text-ink/75">
          Please don’t include sensitive personal information. Attachments aren’t accepted. See the{" "}
          <a href="/privacy/" className="underline">privacy notice</a> for how enquiries are handled.
        </p>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center bg-ink px-6 text-sm font-semibold uppercase tracking-wider text-ivory hover:bg-accent disabled:cursor-not-allowed"
        >
          {state === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </fieldset>
    </form>
  );
}
