# Decisions

## Confirmed
- Headline: Data Scientist, AI for Good & Policy Innovation Professional.
- Core proposition: I help teams test AI before people have to rely on it.
- Stack: Next.js App Router, TypeScript, Tailwind, GitHub, Vercel, Pages CMS.
- Palette: forest green, ivory and muted gold.
- Ripple Green Integrated Limited: Founder / CEO & Chairman, 2025–present.
- Contact: use exact CV email and verified LinkedIn profile; extract and confirm.
- AyéMọlẹ AI: high-level AI-powered climate solution description; technical details pending.
- Public name: Yazid Salahudeen Mikail; preserve Yazid S. Mikail in original bylines.

## Design tokens (revised 23 Dec 2026 — owner dropped forest green)
Ink `#1D1B18`; ivory `#F7F3EC`; stone `#ECE5D8`; accent (bronze) `#845A1E`; muted gold `#C99A45` (fill only); clay `#903F31`; line `#DDD5C7`. All text pairs pass WCAG AA — ratios in `src/app/globals.css`.
Original kit palette (superseded): deep forest `#142F25`, forest action `#235E44`, pale green `#E5F0E6`.

## Stack conflict
The 50-page blueprint recommends WordPress. The owner explicitly selected the Yayandi stack. Use Next.js + Pages CMS, retaining compatible editorial, design, migration, privacy and accessibility requirements.

## Pending
- Confirm domain/DNS ownership.
- Confirm CV email and inbox owner.
- Confirm LinkedIn profile URL.
- Confirm Nest Africa AI Innovation Lab title (Executive Director or CEO).
- Confirm Nest Africa AI Consult title/start date.
- Confirm current Climate Change AI and The Iris Project status.
- Confirm dates/delivery status for 2026 engagements.
- Confirm AyéMọlẹ language list and technical details.
- Reconcile user counts and Lab metrics.
- Approve portrait, event images, logos and downloads.
- Approve personal flood story/hobbies.
- Obtain legacy website export.

## Build decisions (23 Dec 2026)
- Visual direction: owner-supplied Portix reference (dark hero, oversized name, circle portrait, tagged cards, FAQ, dark footer), translated into the forest/ivory/gold palette.
- Body font: **Open Sans** (owner request, replaces Inter). Headings: Source Serif 4. Type scale reduced one step site-wide at owner request.
- Cache Components disabled; fully static SSG.
- Legacy posts migrated from the live WordPress REST API as drafts; images withheld until rights are cleared.
- Legacy post redirects are temporary (307 → `/insights/`) until each post is published, then permanent to the article.
- `/author/yazid/` → `/about/` added (old URL observed on the live site).
- AyéMọlẹ case omits the "20 farming communities" figure and the full language list until sourced (S09, S11).
- Mail provider not chosen; Resend integration provided as an option behind env vars.
- Visual direction revised (23 Dec 2026): owner-supplied "Founderly" reference — light editorial layout, rounded photo hero with gradient fade, "currently leading" overlay card, name-only affiliation strip (no logos), stats + about block, dark footer. Sentence-case serif headings replace uppercase.
- Hero portrait: owner supplied the photograph in chat and asked for it as the hero image (`public/uploads/yazid-salahudeen-mikail.jpg`, 864×1080, 71 KB). Photographer credit and usage rights still to be recorded.
- Footer menu mirrors the header menu (Home + the five header items + Work with me); secondary links (Research, Advisory, Organisations) grouped under "More".

## January 2027 launch comments (31 Dec 2026, owner document)
- Menu order everywhere: Home, About, My Work, Services, Speaking & Facilitation, Insights, Contact (button). "Work with me" removed. Research, Organisations and Privacy sit in the footer.
- `/expertise/` retired and redirected to `/services/`.
- "10 years in international development" replaces "seven years". It never describes AI experience.
- The 20 and 28 March 2023 climate articles are one piece: the 28 March version stays with both authors credited, and the other redirects to it.
- Ripple Green link stays `https://ripplegreenltd.com/`; the owner is renewing the domain.

## Article view counts (1 January 2027)
- Each article shows a public view count: one view per browser, remembered in that browser's local storage. A phone and a laptop count as two.
- Known bots and link previews are not counted. Treat the number as a good guide; a determined person could inflate it.
- Stored in Upstash Redis as one number per article (`views:<slug>`), with nothing about the visitor. Local testing and previews use `views:local:<slug>` and `views:preview:<slug>`.
- A renamed slug starts again from zero.
