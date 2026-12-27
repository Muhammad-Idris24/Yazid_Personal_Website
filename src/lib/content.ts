import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { showDrafts } from "./site";

const CONTENT = path.join(process.cwd(), "content");

/* ---------- shared ---------- */

export const STATUSES = ["draft", "reviewed", "published", "retired"] as const;
const status = z.enum(STATUSES);
const str = z.string().default("");
const dateStr = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}-\d{2}-\d{2}/),
);
const precision = z.enum(["day", "month", "year"]).default("day");
const source = z.object({ label: z.string(), url: z.string().url().optional().or(z.literal("")) });

/** Public builds show only published records; dev/preview also shows draft and reviewed. */
export function isVisible(s: (typeof STATUSES)[number]) {
  if (s === "published") return true;
  if (s === "retired") return false;
  return showDrafts;
}

function readJson<T>(file: string, schema: z.ZodType<T>): T {
  const raw = JSON.parse(fs.readFileSync(path.join(CONTENT, file), "utf8"));
  const parsed = schema.safeParse(raw);
  if (!parsed.success) throw new Error(`Invalid content/${file}: ${parsed.error.message}`);
  return parsed.data;
}

function readCollection<T>(dir: string, schema: z.ZodType<T>): (T & { body: string; file: string })[] {
  const full = path.join(CONTENT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, f), "utf8"));
      const parsed = schema.safeParse(data);
      if (!parsed.success) throw new Error(`Invalid content/${dir}/${f}: ${parsed.error.message}`);
      return { ...parsed.data, body: content.replace(/<!--[\s\S]*?-->/g, "").trim(), file: f };
    });
}

/* ---------- single files ---------- */

const settingsSchema = z.object({
  name: z.string(),
  short_name: z.string(),
  headline: z.string(),
  core_statement: z.string(),
  descriptor: str,
  location: str,
  show_location: z.boolean().default(false),
  working_languages: str,
  email: z.string().email().or(z.literal("")).default(""),
  linkedin_url: z.string().regex(/^https:\/\/(www\.)?linkedin\.com\/in\/[^/]+\/?$/).or(z.literal("")).default(""),
  x_url: z.string().regex(/^https:\/\/(x|twitter)\.com\/[^/]+\/?$/).or(z.literal("")).default(""),
  instagram_url: z.string().regex(/^https:\/\/(www\.)?instagram\.com\/[^/]+\/?$/).or(z.literal("")).default(""),
  contact_form_enabled: z.boolean().default(false),
  portrait: str,
  portrait_alt: str,
});
export type Settings = z.infer<typeof settingsSchema>;
export const getSettings = () => readJson("settings.json", settingsSchema);

const profileSchema = z.object({
  about_intro: str,
  flood_story: str,
  flood_story_approved: z.boolean().default(false),
  training: str,
  where_i_started: str,
  current_work: str,
  what_i_want_to_build: str,
  hobbies: str,
  hobbies_approved: z.boolean().default(false),
  bio_50: str,
  bio_100: str,
  bio_150: str,
  bio_250: str,
  host_intro: str,
  byline: str,
  education: str,
});
const photoSchema = z.object({
  id: z.string().min(1),
  src: z.string().startsWith("/"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  position: z.string().default("50% 50%"),
  alt: z.string().min(1),
  caption: z.string().default(""),
});
export type Photo = z.infer<typeof photoSchema>;
const photosSchema = z.object({ photos: z.array(photoSchema) });
export const getPhotos = () => readJson("photos.json", photosSchema).photos;
export function getPhoto(id: string | undefined): Photo | undefined {
  if (!id) return undefined;
  const p = getPhotos().find((x) => x.id === id);
  if (!p) throw new Error(`Unknown photo id "${id}" — add it to content/photos.json`);
  return p;
}

export const getProfile = () => readJson("profile.json", profileSchema);

const homeSchema = z.object({
  hero_intro: z.string(),
  hero_identity: str,
  hero_credentials: str,
  feature_question: str,
  feature_body: str,
  work_with_me: str,
  organisations_intro: str,
  faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
});
export const getHome = () => readJson("home.json", homeSchema);

export const getExpertise = () =>
  readJson(
    "expertise.json",
    z.object({
      intro: str,
      areas: z.array(z.object({ title: z.string(), question: str, body: str, related_case: str })),
      open_questions: str,
    }),
  );

export const getAdvisory = () =>
  readJson(
    "advisory.json",
    z.object({
      intro: str,
      services: z.array(z.object({ title: z.string(), body: str, outputs: str })),
      how_we_work: str,
    }),
  );


const faqItems = z.array(z.object({ question: z.string(), answer: z.string() })).default([]);

export const getAbout = () =>
  readJson(
    "about.json",
    z.object({
      positioning: str,
      biography: z.string(),
      portrait: z.string(),
      journey: z.array(z.object({ period: z.string(), title: z.string(), body: z.string() })),
      belief: str,
      approach: str,
      roles: z.array(z.object({ title: z.string(), body: z.string() })),
      milestones: z.array(z.object({ period: z.string(), current: z.boolean().default(false), role: z.string(), organisation: z.string(), focus: str })),
      consulting: z.array(z.object({ client: z.string(), role: z.string(), period: str, body: z.string() })),
      learning: str,
      education: z.array(z.object({ title: z.string(), institution: z.string() })),
      certifications: z.array(z.string()),
      fellowships: z.array(z.string()),
      recognition: z.array(z.object({ title: z.string(), detail: str })),
      memberships: z.array(z.string()),
      languages: str,
      short_bio: z.string(),
      one_line_bio: z.string(),
    }),
  );

export const getServices = () =>
  readJson(
    "services.json",
    z.object({
      intro: z.string(),
      services: z.array(z.object({ id: z.string(), title: z.string(), body: z.string(), example: str, cta: z.string(), type: z.string() })),
      retreat_intro: str,
      formats: z.array(z.object({ format: z.string(), when: z.string(), output: z.string() })),
      process: z.array(z.object({ step: z.string(), body: z.string() })),
      question: str,
      question_note: str,
      faq: faqItems,
    }),
  );

/* ---------- collections ---------- */

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

export const TOPICS = {
  "ai-in-practice": "AI in practice",
  "climate-intelligence": "Climate intelligence",
  "data-and-public-policy": "Data and public policy",
  "building-institutions": "Building institutions",
} as const;

const insightSchema = z.object({
  title: z.string(),
  slug,
  status,
  date: dateStr,
  author: z.string(),
  topic: z.enum(Object.keys(TOPICS) as [keyof typeof TOPICS, ...(keyof typeof TOPICS)[]]),
  excerpt: z.string(),
  related_case: str,
  cover: str,
  cover_alt: str,
  cover_credit: str,
  legacy: z.boolean().default(false),
  legacy_url: str,
  legacy_media_removed: z.number().default(0),
});
export type Insight = z.infer<typeof insightSchema> & { body: string };

export function getAllInsights({ includeHidden = false } = {}) {
  return readCollection("insights", insightSchema)
    .filter((i) => includeHidden || isVisible(i.status))
    .sort((a, b) => b.date.localeCompare(a.date));
}
export const getInsight = (s: string) => getAllInsights().find((i) => i.slug === s);

const projectSchema = z.object({
  title: z.string(),
  slug,
  status,
  order: z.number().default(99),
  card_title: str,
  card_summary: str,
  photo: str,
  tags: z.array(z.string()).default([]),
  lede: z.string(),
  location: str,
  organisation: str,
  website: z.string().url().or(z.literal("")).default(""),
  period: str,
  role: z.string(),
  context: z.string(),
  role_detail: z.string(),
  team_contribution: z.string(),
  approach: z.string(),
  evidence: z.string(),
  limitations: z.array(z.string()).min(1, "Every case must state at least one limitation"),
  next_action: str,
  metrics_caption: str,
  metrics: z
    .array(z.object({ sample: z.string(), accuracy: str, precision: str, recall: str }))
    .default([]),
  sources: z.array(source).default([]),
  enquiry_type: str,
});
export type Project = z.infer<typeof projectSchema> & { body: string };

export function getProjects() {
  return readCollection("projects", projectSchema)
    .filter((p) => isVisible(p.status))
    .sort((a, b) => a.order - b.order);
}
export const getProject = (s: string) => getProjects().find((p) => p.slug === s);

const researchSchema = z.object({
  title: z.string(),
  status,
  kind: z.enum(["co-authored", "institutional"]),
  authors: z.string(),
  date: dateStr,
  date_precision: precision,
  venue: str,
  summary: str,
  url: z.string().url().or(z.literal("")).default(""),
  related_case: str,
});
export const getResearch = () =>
  readCollection("research", researchSchema)
    .filter((r) => isVisible(r.status))
    .sort((a, b) => b.date.localeCompare(a.date));

export const ENGAGEMENT_LABELS = {
  "to-confirm": "To confirm",
  invited: "Invited",
  selected: "Selected",
  prepared: "Prepared",
  attended: "Attended",
  delivered: "Delivered",
  covered: "Media coverage",
  published: "Published",
} as const;

const eventSchema = z.object({
  title: z.string(),
  status,
  date: dateStr,
  date_precision: precision,
  kind: z.enum(["speaking", "facilitation", "teaching", "attendance", "media"]),
  engagement_status: z.enum(Object.keys(ENGAGEMENT_LABELS) as [keyof typeof ENGAGEMENT_LABELS]),
  role: str,
  topic: str,
  location: str,
  host: str,
  source_url: z.string().url().or(z.literal("")).default(""),
});
export const getEvents = () =>
  readCollection("events", eventSchema)
    .map((e) => {
      // Guardrail: an event cannot go public until its engagement status and role are confirmed.
      if (e.status === "published" && (e.engagement_status === "to-confirm" || !e.role || !e.source_url)) {
        throw new Error(`content/events/${e.file}: published events need a confirmed engagement status, role and source link`);
      }
      return e;
    })
    .filter((e) => isVisible(e.status))
    .sort((a, b) => b.date.localeCompare(a.date));

export const EXPERIENCE_TYPES = {
  employment: "Roles",
  assignment: "Assignments",
  advisory: "Advisory",
  teaching: "Teaching",
  mentorship: "Mentorship",
  fellowship: "Fellowships & programmes",
  education: "Education",
} as const;

const experienceSchema = z.object({
  organisation: z.string(),
  role: z.string(),
  type: z.enum(Object.keys(EXPERIENCE_TYPES) as [keyof typeof EXPERIENCE_TYPES]),
  period: str,
  status,
  order: z.number().default(99),
  public_note: str,
});
export const getExperience = () =>
  readCollection("experience", experienceSchema)
    .filter((e) => isVisible(e.status))
    .sort((a, b) => a.order - b.order);

const organisationSchema = z.object({
  name: z.string(),
  status,
  order: z.number().default(99),
  role: str,
  period: str,
  kind: str,
  summary: str,
  detail: str,
  photo: str,
  who_should_contact: str,
  website: z.string().url().or(z.literal("")).default(""),
});
export const getOrganisations = () =>
  readCollection("organisations", organisationSchema)
    .filter((o) => isVisible(o.status))
    .sort((a, b) => a.order - b.order);

const resourceSchema = z.object({
  title: z.string(),
  status,
  description: str,
  file: z.string(),
  rights: z.string().min(1),
});
export const getResources = () =>
  readCollection("resources", resourceSchema).filter((r) => isVisible(r.status));

/* ---------- formatting ---------- */

export function formatDate(iso: string, p: "day" | "month" | "year" = "day") {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  if (p === "year") return String(d.getUTCFullYear());
  return d.toLocaleDateString("en-GB", {
    day: p === "day" ? "numeric" : undefined,
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
