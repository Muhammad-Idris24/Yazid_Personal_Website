/** Enquiry types shown on the contact page. Each opens an email with a subject line and prompts. */
export const CATEGORIES = [
  { value: "advisory", label: "Advisory", prompt: "What decision do you need to make, by when, and is there an indicative budget?" },
  { value: "board", label: "Board or committee", prompt: "What is the mandate, term and expected time commitment?" },
  { value: "speaking", label: "Speaking", prompt: "Who is the audience? Include the event date, time zone, location and format." },
  { value: "research", label: "Research", prompt: "What is the question, method, possible partner and timeline?" },
  { value: "partnership", label: "Partnership", prompt: "Which organisation, what shared objective and what role are you looking for?" },
  { value: "company", label: "Company enquiry", prompt: "Is this for Nest Africa AI Consult, Ripple Green, or are you unsure?" },
  { value: "media", label: "Media", prompt: "Which outlet and format? Include your deadline and time zone." },
  { value: "other", label: "Other", prompt: "General questions, networking, access help or a privacy request." },
] as const;

export type Category = (typeof CATEGORIES)[number]["value"];

/** mailto: link with a subject and the category prompt as a starting point for the message. */
export function mailtoFor(email: string, value?: Category) {
  const c = CATEGORIES.find((x) => x.value === value);
  const subject = c ? `${c.label} enquiry` : "Enquiry";
  const body = c ? `${c.prompt}\n\n` : "";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
}
