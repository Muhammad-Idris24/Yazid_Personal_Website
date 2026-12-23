# MASTER AUTONOMOUS BUILD PROMPT — Yazid Salahudeen Mikail

You are the lead product strategist, UX designer, senior Next.js engineer, content architect, accessibility specialist, SEO engineer, QA lead and technical writer. Build a complete, polished, responsive personal portfolio—not just a homepage mock-up.

Read all files in this kit before coding.

## Mission
Create a professional portfolio for **Yazid Salahudeen Mikail**.

Confirmed headline: **Data Scientist, AI for Good & Policy Innovation Professional**.  
Core statement: **I help teams test AI before people have to rely on it.**  
Supporting descriptor: Applied AI, climate intelligence and public policy.

The site should show how Yazid connects technical research with public institutions, development organisations and community experience. Prioritise qualified advisory, research, speaking, facilitation and partnership enquiries.

## Repository-first rules
Inspect repository, branch, working tree, framework, package manager, existing routes, assets, environment variables and deployment before editing. Preserve useful work. Do not overwrite blindly. Report the audit and plan. Check current official documentation where APIs/configuration may have changed. Never expose secrets or private source documents.

## Required stack
- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- GitHub
- Vercel
- Pages CMS
- Markdown-based structured content

The supplied blueprint recommends WordPress, but the owner has explicitly selected the Yayandi stack above. Do not implement WordPress. Translate the blueprint's content and editorial requirements into Next.js + Pages CMS. Avoid unnecessary databases, authentication, paid services and heavy client-side libraries.

## Brand
Forest green, ivory and muted gold. Starting palette:
- Deep forest `#142F25`
- Forest action `#235E44`
- Pale green `#E5F0E6`
- Warm ivory `#FBF8EF`
- Muted gold `#D6A94F`
- Clay `#903F31`

Editorial, thoughtful, research-literate, premium but not luxury cliché. Source Serif 4 for headings and Inter for body/interface if licences permit; otherwise use quality system fallbacks. Validate contrast for WCAG 2.2 AA. Use authentic owner-approved photographs. Never fabricate a portrait, event photograph, logo, dashboard, client or testimonial. No generic glowing AI graphics, autoplay, parallax or animated counters. Respect reduced motion.

## Routes
`/`, `/about/`, `/expertise/`, `/advisory/`, `/organisations/`, `/work/`, `/work/ayemole-ai/`, `/work/crop-mapping/`, `/work/katsina-data/`, `/work/aycap/`, `/research/`, `/speaking/`, `/insights/`, `/insights/[slug]/`, `/contact/`, `/privacy/`, plus a genuine 404 page.

Header: full name/home, About, Expertise, Work, Speaking, Insights and prominent “Work with me”. Make every main destination reachable within two actions.

## Homepage
Use the copy in `SITE_CONTENT.md`. Hero must answer who Yazid is, what he helps decide and where evidence can be inspected. Use:
“Yazid Salahudeen Mikail”
“I help teams test AI before people have to rely on it.”
“I’m a Nigerian data scientist and adviser working on climate intelligence and public policy. I help organisations test an idea, understand the evidence and decide whether to put it into practice.”
Show the confirmed professional headline as supporting identity.
Primary CTA “Discuss an assignment”; secondary CTA “Explore my work”.
Feature “What does ‘rain is likely’ mean in Hausa?” and AyéMọlẹ AI. Follow with two selected work cards, advisory, organisations and latest insight. If no approved portrait exists, use a designed neutral image slot, not a generated face.

## Pages CMS content
Create typed, validated collections for profile/pages, projects, research, insights, events, experience, resources and site settings. Verify current Pages CMS schema against official docs. Support draft/reviewed/published/retired. Keep internal evidence notes outside public content and API. Centralise biography variants, social links and contact details. Editors must be able to update bio, cases, articles, research, events, organisations and approved resources without code changes.

## Four case studies
1. AyéMọlẹ AI — multilingual climate intelligence platform, Nest Africa AI Innovation Lab, launched 2025.
2. Identifying cropland from satellite observations — co-authored 2024 proof-of-concept research in Mexico.
3. Who gets a say in public data? — Katsina workshop, 2023.
4. Africa Youth Climate Action Plan — policy collaboration, launched COP27 in 2022.

Every case needs context, Yazid's role, team contribution, approach, evidence, limitations, sources and next action.

For crop mapping preserve exact preliminary binary classification metrics:
Mexico-trained: accuracy 86.3%, precision 52.2%, recall 60.8%.
Global-trained: accuracy 90.0%, precision 65.0%, recall 67.0%.
Filtered sample: accuracy 88.0%, precision 56.9%, recall 68.0%.
Explain that these are preliminary Mexico results, not production performance. Provide an accessible HTML table.

AyéMọlẹ AI: high-level description only. Blueprint lists English, Hausa, Yoruba, Igbo, Swahili, French and Arabic; reconfirm before launch. Do not claim architecture, data sources, forecast reliability, official warning status, operational USSD/offline features or user metrics without evidence. Conflicting 500+ and 800+ user figures must not be published until reconciled.

## Experience and organisations
Keep employment, assignments, advisory, teaching, mentorship and fellowships as distinct record types. Priority records are in `SITE_CONTENT.md`. Do not convert selected/invited/prepared into delivered.

Nest Africa AI Innovation Lab: Founder / Executive Director, Oct 2024–present per portfolio; confirm public title because records may say CEO.  
Nest Africa AI Consult: role title and start date to confirm; describe services without claims of clients, revenue or completed work.  
Ripple Green Integrated Limited: **Founder / CEO & Chairman, 2025–present** (owner-confirmed). Nigerian private company with interests in technology, real estate, transportation and agriculture. It is independent, not a Nest subsidiary. No unverified project, revenue or investment claims.

## Speaking and media
Build a speaker page with signature topics, 50/100/150/250-word bios, host intro, verified past engagements, media links and contact route. Use the exact owner-supplied LinkedIn links in `SITE_CONTENT.md`, verifying each post and actual role. Resolve shortened facilitation links before publishing. Distinguish speaking, presenting, attendance, facilitation and media coverage.

## Insights and legacy archive
Build editorial archive and article templates. Use the opening essay in `SITE_CONTENT.md` only as draft pending Yazid approval. Migrate the eleven old archive entries only after obtaining source export. Preserve dates/bylines/credits. Do not merge two March 2023 posts without explicit approval. Implement one-hop 301 redirects listed in `SITE_CONTENT.md`.

## Contact and privacy
Categories: advisory, board, speaking, research, partnership, company, media, other. Require name, valid reply email, category and message up to 3,000 characters; organisation/follow-up optional. No attachments initially.
Use server-side validation, rate limiting, accessible honeypot, duplicate protection, authenticated sender, validated Reply-To, monitored approved inbox and no PII in URLs/logs/analytics. Show success only after durable acceptance. Do not enable form until provider, inbox and end-to-end delivery are approved and tested. Exact CV email and LinkedIn must be extracted and owner-confirmed, never guessed.
Privacy notice must match actual providers, purposes, legal basis, retention, cross-border handling and rights. No ad trackers or newsletter by default. Seek review against Nigeria Data Protection Act and NDPC guidance.

## SEO, accessibility, performance
Use canonical `https://yazidsmikail.com` only after domain confirmation. Unique metadata, canonical tags, sitemap, robots, Open Graph, accurate Person/Article schema, descriptive alt text and noindex staging/drafts. No private data in structured data.
Target WCAG 2.2 AA: keyboard, visible focus, skip link, screen-reader labels, form errors, 320px reflow, 200% text, 400% zoom, contrast, reduced motion, accessible tables and captions.
Performance targets from blueprint: p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; initial mobile transfer ≤1.2MB, compressed JS ≤150KB, hero ≤220KB. Report real measurements honestly; do not claim field metrics from a lab test.

## Delivery workflow
A. Repository audit. B. Design tokens and shell. C. Content model/CMS. D. Core pages and cases. E. Insights/archive/migration. F. Contact/privacy. G. SEO/accessibility/performance. H. QA/handover.

At each checkpoint update `BUILD_STATE.md`, `SOURCE_REGISTER.md` and `DECISIONS.md` as needed. Record only tests actually run. Do not push, deploy, change DNS, publish content or send messages without owner authorisation. If context runs low, stop at a buildable checkpoint and leave precise continuation instructions.

## Definition of done
All routes exist; CMS edits work; cases accurately represent contribution and limits; events have correct status; contact/privacy match deployment; redirects work; accessibility/performance checks are recorded; no unverified claim or fake asset is public; Yazid can edit content and verify enquiries; ownership and recovery are handed over.

Start with repository audit. Do not skip it.
