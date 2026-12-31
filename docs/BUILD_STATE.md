# Build State — Yazid Portfolio

**Status:** Phases B–G implemented locally; awaiting owner inputs and review  
**Last updated:** 23 December 2026  
**Production deployment:** Initial commit is on GitHub and deployed by the owner to yazid-personal-website-ten.vercel.app (temporary, noindex). Later work is local and uncommitted.

## A. Repository audit (23 Dec 2026)
- Folder contained only this build kit (`README.md`, `docs/`). No existing code, no git repository, no deployment, no env vars, no assets.
- Scaffolded fresh: Next.js 16.5.3 (App Router, Turbopack), React 19.3, TypeScript strict, Tailwind CSS 4.3, npm, Node 24 (engines ≥20.9).
- Cache Components left off: this is a fully static content site; classic SSG with `dynamicParams = false`.
- `git init` not run, nothing committed — owner to create/connect the GitHub repository.

## Implemented
- **Design system** (`src/app/globals.css`, `src/components/ui.tsx`): forest/ivory/gold tokens, Source Serif 4 headings, Open Sans body (owner request, replaces Inter), skip link, visible focus, reduced motion. Layout direction from owner-supplied Portix reference: dark hero, oversized name, circular portrait slot, tagged work cards, FAQ accordion, dark footer with large nav.
- **Visual direction revised 23 Dec 2026** to the owner’s “Founderly” reference: light layout, owner-supplied portrait as the hero image, warm ivory/charcoal/bronze/gold palette (forest green removed at owner request), sentence-case Source Serif headings, rounded cards. Footer menu now mirrors the header.
- **No fake assets:** the only photo is the owner-supplied portrait; the monogram slot remains as fallback if it is removed. Case "covers" are typographic panels built from each case's own figures.
- **Content model** (`content/`, `src/lib/content.ts`, `.pages.yml`): settings, profile/bios, home, expertise, advisory (files); insights, projects, research, events, experience, organisations, resources (collections). Zod-validated at build — invalid content fails the build. Status `draft | reviewed | published | retired`; only `published` renders publicly.
- **Routes:** all 16 required routes + 404, sitemap, robots, `/api/contact`.
- **Four cases** with context, role, team contribution, approach, evidence, limitations, sources, next action. Crop metrics in an accessible HTML table with caption (exact values).
- **Legacy archive:** all 11 posts exported from the live WordPress REST API (`/wp-json/wp/v2/posts`) on 23 Dec 2026, converted to Markdown, saved as **drafts** with original dates, byline "Yazid S. Mikail", original URL and count of removed images. March 20 and March 28 posts kept separate. Images not migrated (rights uncleared).
- **Redirects** (`next.config.ts`): `/service/`→`/advisory/`, `/now/`→`/about/#current`, `/latest-news/` and `/latest-news/page/N/`→`/insights/`, `/author/yazid/`→`/about/` (added; verified on old site). Each legacy post: 307 → `/insights/` while draft, automatically 308 → its article once published.
- **Contact:** form + API with server validation, 3,000-char limit, honeypot, per-instance rate limit and duplicate suppression, Reply-To from validated email, success only on provider acceptance, no PII logged. **Disabled**: requires `contact_form_enabled: true` in CMS *and* `CONTACT_DELIVERY` env.
- **SEO:** per-page titles from SITE_CONTENT §14, Person + Article JSON-LD, canonicals only when `NEXT_PUBLIC_SITE_URL` set; noindex everywhere unless `SITE_INDEXABLE=true` on production.

## Layout and labelling update (23 Dec 2026, owner requests)
- Status labels removed from the site UI: no preview banner and no "draft — not public" badges. Unpublished records are still excluded from public builds; in local/preview builds they now appear unlabelled, so check the CMS status before sharing a preview link.
- Full-width layout: container widened to 96rem with responsive side padding; page heroes, case studies, About, articles use two-column layouts on large screens. Long-form text keeps a 78-character reading measure.
- Overflow check: 16 routes × 320/768/1024/1440/1920 px — no horizontal overflow.

## Photographs (23 Dec 2026, owner request)
- 17 owner-supplied photos added (see SOURCE_REGISTER "Photographs supplied by the owner"). Hero now uses the 2048×2560 original of the same studio shot.
- Placement: homepage hero, About block, "In the room" strip and Work-with-me band; About sidebar portrait and "At work and beyond" gallery; Speaking photo grid; AYCAP case header; Nest Africa AI Innovation Lab card; Advisory and Contact portraits.
- Photo list, alt text and captions are CMS-editable (content/photos.json); projects and organisations take an optional photo ID.
- Checked: all photos load at 375 and 1440 px; no horizontal overflow on 7 photo pages at 320/768/1440 px; lint, typecheck and build pass.

## Social cards and SEO (23 Dec 2026, owner request)
- Share card (1200×630 JPEG, ~71 KB): dark panel with name, tagline and core statement, studio portrait on the right. Site-wide card at /opengraph-image/ and /twitter-image/; each case study and article gets its own card with its title and summary (src/lib/og.tsx).
- Every page emits og:title/description/url/image/type/site_name/locale and twitter:card=summary_large_image with title, description and image (withSocial in src/lib/site.ts).
- Monogram favicon and Apple touch icon (src/app/icon.tsx, apple-icon.tsx); web manifest.
- Structured data: WebSite (layout), Person with image, knowsAbout and worksFor (home), CreativeWork + BreadcrumbList (cases), Article with image and dates (articles).
- robots.txt: blocks all crawlers until launch; after launch allows everything except /api/ and lists the sitemap. sitemap.xml: published pages only, with lastmod from content files, priority, change frequency and images.
- Optional GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION env vars.
- Tested with a production build using a placeholder domain (NEXT_PUBLIC_SITE_URL=https://launch-test.example, SITE_INDEXABLE=true): robots, sitemap, canonical, og/twitter tags on 5 pages, per-case cards, JSON-LD types, and card responses (200 image/jpeg, no redirect). Not tested against Facebook/LinkedIn/X debuggers — needs the live domain.
- Launch blocker: share images need an absolute address. Until NEXT_PUBLIC_SITE_URL is set (or the site runs on Vercel, which supplies its own address), previews will not show the image.

## Second photo batch (23 Dec 2026)
- 31 new event and portrait photos (see SOURCE_REGISTER "Second photo batch"). Homepage "In the room" now leads with COP30, YOUNGO Baku and RCOY Africa; Speaking has an uncropped 26-photo gallery ("On stage and in the room"); Expertise has a 3-photo strip; About gallery extended; Advisory uses the SEMA meeting photo; Nest Lab card uses the exhibition stand.
- Vercel address (yazid-personal-website-ten.vercel.app) checked 23 Dec: it serves the initial commit — no og:image, card URL returns 404. This session's work is not yet committed. On Vercel the share-card base URL comes from VERCEL_PROJECT_PRODUCTION_URL automatically; keep NEXT_PUBLIC_SITE_URL and SITE_INDEXABLE unset until yazidsmikail.com is attached, so the temporary vercel.app address is never indexed.
- Checked: lint, typecheck, build; no horizontal overflow on 6 photo pages at 320/768 px; homepage and Speaking layouts viewed at 1440 px.

## Contact, images and navigation (23 Dec 2026, owner requests)
- Contact form removed (component, /api/contact route, Resend settings). Contact is now email (yazidsmikail@gmail.com, owner-supplied) and LinkedIn (https://www.linkedin.com/in/yazid-s-mikail/, owner-supplied; tracking parameters removed). Topic links open an email with a subject line and prompts. Privacy notice updated (no form; Gmail, LinkedIn and Vercel named; retention still to be stated). Email and LinkedIn also appear in the footer and Person structured data (sameAs).
- Images: one presentation system — uniform thumbnail grids (3:2 events, 4:5 portraits), small captions, calmer frames, and a full-size viewer (uncropped, with caption, arrow keys, Esc). Applied to the homepage, Speaking, About and Expertise; case, organisation, contact and band photos resized. Homepage About photo swapped for a 2400 px original (meeting-name-placard).
- Header is sticky on all pages; side columns and anchor targets offset to sit below it; mobile menu scrolls within the viewport.
- Checked: lint, typecheck, build; no horizontal overflow on 6 pages at 320/768 px; email links, viewer, sticky header (desktop and mobile) checked in the browser.

## Tightening pass (27 Dec 2026)
- Content width 1536 → 1280px; section padding, gaps and the 3xl–6xl heading scale reduced site-wide (tokens in globals.css).
- Work: four compact cards with photos (AyéMọlẹ AI image from ayemoleai.com; Katsina workshop photo; AYCAP launch). Crop-mapping keeps a chart from its published results (the arXiv licence does not allow reusing the paper's figures).
- Insights: original featured images recovered from the old site's media library for the 10 archived articles (resized only; small originals enlarged 2× by resampling) and shown as list thumbnails and article covers.
- No photo repeats across pages except the official headshot (hero, About download) and the Nest Africa stand (Organisations entry).
- Closing calls to action are inset panels; the footer is darker with a gold top rule.
- The navigation marks the current page (bronze underline on desktop, highlighted "You are here" row in the phone menu, `aria-current="page"`); child pages mark their section.
- Drive folder checked: no files newer than the zip already imported.
- Checked: lint, typecheck, production and preview (drafts) builds; no horizontal overflow on 13 pages at 320/390/430px; desktop and phone viewed in the browser.

## Site rebuild on the review and case-study framework (27 Dec 2026)
- Sources: Yazid's "Website Review Draft 01" (positioning, homepage order, services, consulting evidence, contact routes, design fixes), the CV PDF, the Master Professional Portfolio, owner-supplied bios and social handles. yayandi.com/about used only as a structural case study (no text copied).
- Positioning: strategy consultant, data scientist and facilitator. New title, headline, share card and keywords.
- Navigation: Services, Work, About, Speaking, Research, Contact. Insights appears automatically once an article is published. /advisory/ → /services/ (308).
- Homepage: opening + Katsina proof line → services → three work examples → AyéMọlẹ AI → founder profile + organisations → three images → closing invitation. Affiliation strip, floating card, notebook and FAQ removed.
- Services (new, content/services.json): three services paired with past assignments, retreat formats, facilitation process, specialist advice (advisory.json), FAQ.
- About (content/about.json): biography, journey and philosophy, roles, milestones, consulting assignments, education and certifications, recognition, fellowships, memberships, organiser biographies with copy buttons, headshot download.
- Work: consulting assignments section. Katsina case ends with "Plan a stakeholder workshop".
- Speaking: topics, formats and biographies before photos; 8 photos first, 17 more behind a toggle; pending-coverage message removed.
- Contact: /contact/?type=… preselects the enquiry; new "Workshop or retreat" type; "Company enquiry enquiry" fixed; copyable prompt and address; LinkedIn, X and Instagram.
- Design: gold-on-cream numerals → bronze; captions 14px; hero crop excludes the blue vase; phone shows the headline before the portrait.
- Held back pending owner confirmation (per the review): naming Transparency International / CISLAC for the Great Green Wall work, the Nest 2027 planning quote, YandyTech facilitation, and the two ventures' names.
- Checked: lint, typecheck, build; no horizontal overflow on 11 pages at 320/390/430 px; desktop and phone viewed in the browser; /advisory/ redirect, contact preselection and sameAs verified.

## Tests actually run (23 Dec 2026, local Windows)
- `eslint` — pass. `tsc --noEmit` — pass. `next build` — pass (22 static pages).
- Production server (`next start`): redirects returned expected 308/307 targets; draft articles 404; Insights/Speaking show empty-state copy; robots `Disallow: /`; `noindex, nofollow` meta; `POST /api/contact` → 503 (form closed).
- 320 px reflow (re-run after redesign): all 18 checked URLs; long words/tables in migrated articles now wrap/scroll. No forest-green colours remain in rendered pages.
- Earlier 320 px run: all 18 checked URLs (incl. 404) have no horizontal overflow after fixing the crop table grid; one `<h1>` per page.
- Homepage JS (build output, gzip -9): 181 KB across 8 chunks; HTML 12 KB gzip. **Over** the 150 KB target. All of it is Next.js 16.5 / React 19.3 runtime (no app or validation code on the homepage). Meeting the target would need a lighter framework setup — owner decision. Not a Lighthouse or field measurement.
- Not yet run: Lighthouse/axe, screen reader, 200%/400% zoom, cross-browser/device matrix, Pages CMS login against a real repo, contact end-to-end.

## Alignment pass against BUILD_PROMPT.md (23 Dec 2026)
- All 17 required routes + 404 present; header items and “Work with me” as specified; homepage order and copy as specified (FAQ block added from the owner’s visual reference, answers taken from SITE_CONTENT advisory/speaking copy).
- Speaking/media: every event now `engagement_status: to-confirm` (no delivery status inferred from post titles or abbreviations). The build **fails** if an event is published without a confirmed status, role and source link.
- Internal verification notes removed from content files; they live only in `docs/SOURCE_REGISTER.md`.
- Approved resources render on /speaking/ only when a published resource with a file and rights record exists.
- Deviations, all owner-directed: Open Sans replaces Inter; smaller type scale.
- Repository privacy: `docs/SOURCE_REGISTER.md` and other kit docs must not be public — keep the GitHub repo private or move `docs/` out before making it public.

## Owner inputs still needed
Exact CV email + inbox; verified LinkedIn URL; Nest Lab public title; Consult title/date; AyéMọlẹ language list and sources; approval of essay, flood story, hobbies; verification of each speaking/media item (all draft) and resolution of the 11 `lnkd.in` links (not yet added); approved portrait/images; domain/DNS; mail provider choice (Resend is wired as one option); privacy notice providers/retention + NDPA review.

## Continuation
1. Owner creates GitHub repo; `git init`, commit, push; connect Vercel (set `SHOW_DRAFTS=true` on previews) and Pages CMS.
2. Owner reviews drafts in a preview build; flip approved records to `published` in Pages CMS.
3. Run Lighthouse/axe + manual a11y; trim JS if needed.
4. Configure contact after approval; finish privacy notice; test all 8 categories end to end.
5. Domain confirmed (31 Dec 2026): `https://www.yazidsmikail.com` is fixed in `src/lib/site.ts` and `next.config.ts`; `NEXT_PUBLIC_SITE_URL` is no longer used. Production is indexable unless `SITE_INDEXABLE=false`. This replaces the earlier domain and indexing notes above.

## January 2027 launch comments (31 Dec 2026)
All 40 comments applied except the items below. This replaces earlier notes on the page structure, `expertise.json`, `advisory.json`, the FAQ and the header button. New content files: `work.json`, `speaking.json`, `notebook.json`.

Still needed from the owner:
- Enquiry retention period, for the two unfinished statements in `src/app/privacy/page.tsx`.
- Author lists for the reservoir and cholera papers.
- The finished ten-year reflection.
- Sitemap submission in Google Search Console, and enquiry tracking after launch.
