# Build State — Yazid Portfolio

**Status:** Phases B–G implemented locally; awaiting owner inputs and review  
**Last updated:** 23 December 2026  
**Production deployment:** Not authorised — nothing pushed, deployed or published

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
5. Confirm domain → set `NEXT_PUBLIC_SITE_URL`, then `SITE_INDEXABLE=true` at launch.
