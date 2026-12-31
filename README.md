# Yazid Salahudeen Mikail — Autonomous Website Build Kit

**Stack:** Next.js App Router, TypeScript, Tailwind CSS, GitHub, Vercel and Pages CMS.  
**Primary domain:** `https://www.yazidsmikail.com` — every other address redirects here.

## Start
1. Open the existing Yazid website repository in Codex or Claude Code.
2. Give the agent `docs/BUILD_PROMPT.md`.
3. Require a repository audit before editing.
4. Use `docs/SITE_CONTENT.md` as the editorial source of truth.
5. Track unresolved claims in `docs/SOURCE_REGISTER.md`.
6. Update `docs/BUILD_STATE.md` at every checkpoint.
7. Do not deploy or publish without owner approval.

## Included
- `docs/BUILD_PROMPT.md` — autonomous build instructions.
- `docs/SITE_CONTENT.md` — website copy and content inventory.
- `docs/DECISIONS.md` — confirmed stack, identity and decisions.
- `docs/BUILD_STATE.md` — continuation state.
- `docs/SOURCE_REGISTER.md` — internal verification controls (kept locally, not in the repository).
- `docs/EDITOR_GUIDE.md` — Pages CMS guide.
- `docs/QA_CHECKLIST.md` — release tests.
- `docs/DEVELOPER_HANDOFF.md` — owner handover.

## Publication rules
Never invent email addresses, LinkedIn URLs, project results, client names, testimonials, media rights, event roles or dates. Keep private source documents and verification notes out of the public repository. Distinguish Yazid's contribution from team and institutional results. Distinguish invited, selected, attended, prepared and delivered roles.

## Run locally
```
npm install
npm run dev      # http://localhost:3000 — shows draft/reviewed records, marked
npm run build    # public build — published records only
npm run lint && npm run typecheck
```
Content lives in `content/` and is edited through Pages CMS (`.pages.yml`). Environment switches are in `.env.example`. Current status: `docs/BUILD_STATE.md`.
