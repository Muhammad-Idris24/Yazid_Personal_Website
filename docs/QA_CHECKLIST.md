# QA and Release Checklist

Record actual test evidence. Do not tick items without running the checks.

## Build
- [ ] Repository/branch/working tree inspected.
- [ ] TypeScript, lint, unit tests and production build pass.
- [ ] No secrets/private docs committed.
- [ ] Dependencies minimal and supported.

## Routes/content
- [ ] All required routes work.
- [ ] Four case studies accurately state role, team contribution, evidence and limitations.
- [ ] Crop metrics match approved table and accessible HTML table exists.
- [ ] Research author credits and links correct.
- [ ] Event statuses distinguish invited/selected/attended/delivered/covered.
- [ ] No fake testimonials, clients, awards, logos or images.
- [ ] AyéMọlẹ diacritics render correctly.
- [ ] Ripple Green role/date correct.
- [ ] Contact details verified.
- [ ] Legacy posts migrated from source export; March posts not merged without approval.

## CMS
- [ ] Pages CMS config matches current official docs.
- [ ] Correct repository/branch.
- [ ] Draft/internal fields not public.
- [ ] Owner can preview and publish.
- [ ] Owner can edit bio, case, article, event and resource without developer.
- [ ] Rights/alt text required for images.

## Contact/privacy
- [ ] Approved inbox and sender domain.
- [ ] All eight categories tested.
- [ ] Server validation, rate limit, honeypot and duplicate protection.
- [ ] Success only after durable acceptance.
- [ ] No personal data in URLs/logs/analytics.
- [ ] Privacy notice matches actual providers and legal review complete.

## SEO/migration
- [ ] Canonical domain confirmed.
- [ ] Titles, descriptions, canonical, sitemap, robots and OG metadata correct.
- [ ] Accurate Person/Article schema.
- [ ] Staging/drafts noindex.
- [ ] Legacy URLs mapped and one-hop 301s tested.
- [ ] No unrelated redirects to homepage.

## Accessibility/performance
- [ ] WCAG 2.2 AA automated and manual review.
- [ ] Keyboard, focus, skip link, screen reader, form errors, 320px reflow, 200% text and 400% zoom.
- [ ] Contrast and reduced motion.
- [ ] Alt text, captions and accessible tables.
- [ ] Responsive images and reserved dimensions.
- [ ] Initial JS/mobile transfer measured.
- [ ] Lab/field performance clearly distinguished.

## Device matrix
Test 320, 390, 768, 1024 and 1440 CSS px on Chrome, Safari, Firefox, Edge, iOS and Android.

## Release
- [ ] Owner approves claims, copy, images and downloads.
- [ ] Domain, Vercel, mail and backup ownership confirmed.
- [ ] Restore and rollback tested.
- [ ] Production deployment explicitly authorised.
- [ ] Post-launch home, contact, cases, articles, redirects and sitemap checked.
- [ ] Handover walkthrough complete.
