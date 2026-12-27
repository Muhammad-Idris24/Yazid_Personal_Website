/** Enquiry types. Each opens an email with a subject line and prompts; /contact/?type=<value> preselects one. */
export const CATEGORIES = [
  { value: "advisory", label: "Consulting assignment", subject: "Consulting enquiry", prompt: "What decision do you need to make, by when, and how will the result be used? An indicative budget range is helpful but optional." },
  { value: "facilitation", label: "Workshop or retreat", subject: "Workshop or retreat enquiry", prompt: "Retreat or workshop? What should the group have decided by the time everyone leaves? Include group size, dates, time zone, venue or online format, and working language." },
  { value: "speaking", label: "Speaking", subject: "Speaking enquiry", prompt: "Who is the audience? Include the topic, format, event date, time zone, location and recording arrangements." },
  { value: "research", label: "Research collaboration", subject: "Research collaboration enquiry", prompt: "What is the research question, who is the partner, what contribution do you expect from me and what is the timeline?" },
  { value: "company", label: "Team proposal", subject: "Company enquiry", prompt: "Does this concern Nest Africa AI Consult, Ripple Green, or would you like an introduction? Tell me what you need delivered." },
  { value: "partnership", label: "Partnership", subject: "Partnership enquiry", prompt: "Which organisation, what shared objective and what role are you looking for?" },
  { value: "board", label: "Board or committee", subject: "Board or committee invitation", prompt: "What is the mandate, term and expected time commitment?" },
  { value: "media", label: "Media", subject: "Media enquiry", prompt: "Which outlet and format? Include your deadline and time zone." },
  { value: "other", label: "Something else", subject: "Enquiry", prompt: "General questions, networking, access help or a privacy request." },
] as const;

export type Category = (typeof CATEGORIES)[number]["value"];

/** mailto: link with a subject and the category prompt as a starting point for the message. */
export function mailtoFor(email: string, value?: Category) {
  const c = CATEGORIES.find((x) => x.value === value);
  const subject = c ? c.subject : "Enquiry";
  const body = c ? `${c.prompt}\n\n` : "";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
}

/** On-site route to the contact page with an enquiry type preselected. */
export const contactFor = (value: Category) => `/contact/?type=${value}`;
