import { z } from "zod";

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

export const MESSAGE_MAX = 3000;

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(120, "Name is too long."),
  email: z.string().trim().max(254).email("Enter a valid email address so I can reply."),
  category: z.enum(CATEGORIES.map((c) => c.value) as [string, ...string[]], { message: "Choose what your enquiry is about." }),
  organisation: z.string().trim().max(160).optional().default(""),
  message: z
    .string()
    .trim()
    .min(1, "Enter a message.")
    .max(MESSAGE_MAX, `Keep your message under ${MESSAGE_MAX.toLocaleString("en-GB")} characters.`),
  // Honeypot: must stay empty.
  website: z.string().max(0).optional().default(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;
