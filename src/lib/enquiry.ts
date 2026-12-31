/**
 * Enquiry choices on the contact page, in display order. Each has its own address
 * (/contact/?type=…, plus &topic=… for the consulting subjects), email subject and message.
 * Words in [square brackets] are for the visitor to fill in.
 */
export const CHOICES = [
  { type: "advisory", topic: "ai", label: "AI strategy and team training", subject: "AI assessment or team training", message: "Hi Yazid, I’m with [organisation]. We’d like to explore AI for [programme or staff task]. Our current challenge is [issue]. Could you suggest an approach and fee for [time frame]?" },
  { type: "advisory", topic: "climate", label: "Climate policy and SDG alignment", subject: "Climate policy and SDG alignment", message: "Hi Yazid, we work on [programme] in [location]. We need help reviewing [climate risks, policy commitments or indicators]. Would you be available by [date], and what would the assignment cost?" },
  { type: "facilitation", topic: "", label: "Strategy retreat or workshop", subject: "Strategy retreat or workshop", message: "Hi Yazid, we’re bringing together [number and roles] in [location or online] on [dates]. By the end, we need to agree on [decision]. Could you share your availability, proposed approach and fee?" },
  { type: "speaking", topic: "", label: "Speaking or moderation", subject: "Speaking or moderation", message: "Hi Yazid, we’d like to invite you to [event] on [date, time and time zone]. The audience is [group], and we’d like a [talk, panel or moderated discussion] about [topic]. What is your availability and fee?" },
  { type: "advisory", topic: "enterprise", label: "Founder mentorship or accelerator support", subject: "Founder mentorship", message: "Hi Yazid, we support [number and stage of ventures]. They need help with [challenge]. Could you propose a clinic or mentoring arrangement for [dates] and share your fee?" },
  { type: "advisory", topic: "research", label: "Research, evaluation or grant review", subject: "Research or grant review", message: "Hi Yazid, we need an independent review of [materials or proposals] by [date]. We’d like [output]. Could you confirm your availability, any conflicts to consider and your fee?" },
  { type: "advisory", topic: "", label: "Other consulting assignment", subject: "Consulting enquiry", message: "Hi Yazid, I’m writing from [organisation]. We need support with [brief] by [date]. Could you suggest a scope and fee?" },
  { type: "board", topic: "", label: "Board or advisory role", subject: "Board or advisory invitation", message: "Hi Yazid, we’d like to discuss an advisory role with [organisation]. The mandate is [purpose], the expected commitment is [time] and the terms are [details]. Are you open to a conversation?" },
  { type: "research", topic: "", label: "Research collaboration", subject: "Research collaboration", message: "Hi Yazid, we are studying [question] and would like to explore [contribution]. Our timeline is [dates] and the current funding position is [details]. Could we discuss it?" },
  { type: "company", topic: "", label: "Team proposal", group: "Team proposal or partnership", subject: "Team proposal", message: "Hi Yazid, our assignment requires [areas of expertise]. Would your team be interested in a proposal for [brief] by [date]?" },
  { type: "partnership", topic: "", label: "Partnership", group: "Team proposal or partnership", subject: "Partnership", message: "Hi Yazid, I’m with [organisation]. We’re exploring a partnership on [idea] and would like to discuss [specific role]. Would you be open to a conversation?" },
  { type: "media", topic: "", label: "Media enquiry", subject: "Media enquiry", message: "Hi Yazid, I’m with [outlet]. We’d like to interview you on [topic] for [format]. The deadline is [date and time zone]. Are you available?" },
  { type: "other", topic: "", label: "Something else", subject: "General enquiry", message: "Hi Yazid, I’m [name]. I’m reaching out about [reason]. Could we discuss [request]?" },
] as const;

export type Choice = (typeof CHOICES)[number];
export type Category = Choice["type"];
export type ConsultingTopic = Exclude<Extract<Choice, { type: "advisory" }>["topic"], "">;

/** The choice an address asks for. An unknown topic falls back to its type; anything else to general consulting. */
export function findChoice(type: string | null, topic: string | null): Choice {
  return (
    CHOICES.find((c) => c.type === type && c.topic === (topic ?? "")) ??
    CHOICES.find((c) => c.type === type && c.topic === "") ??
    CHOICES.find((c) => c.type === "advisory" && c.topic === "")!
  );
}

/** On-site route to the contact page with an enquiry preselected. */
export const contactFor = (type: Category, topic?: ConsultingTopic | "") => `/contact/?type=${type}${topic ? `&topic=${topic}` : ""}`;

/** mailto: link that opens a draft with the subject and message filled in. */
export const mailtoFor = (email: string, c: Choice) =>
  `mailto:${email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(c.message)}`;

/** Plain-text version of the same draft, for anyone without an email app. */
export const templateFor = (c: Choice) => `Subject: ${c.subject}\n\n${c.message}`;
