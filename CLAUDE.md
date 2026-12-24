# PROJECT OVERVIEW

Personal portfolio of **Rayan Al-Omaireeni** — Product Designer (UX · UI · AI), CIS graduate @ King Saud University.

V5 redesign (black, Arabic first) is built in Astro and not yet published. V3 is preserved under `legacy/`; V4 (Desert Coral) is in git history. **All redesign decisions live in `docs/redesign/` — read `DECISION_LOG.md` first; decisions 26 onward describe V5 and win over anything older.** That log is the source of truth; do not re-litigate approved decisions.

## DIRECTION (approved)

- Black ground, white type, ember accent. Homepage follows abdulrazaq.framer.ai closely with Rayan's own work.
- Approved prototypes: `docs/redesign/v5-directions/` (`d3-home.html`, `d2-autorag|dshopper|club|routine.html`). The site must match them.
- Typography: Thmanyah Sans, read from the visitor's computer until web permission is settled. **Never commit the font files.**
- Shared tokens in `src/styles/tokens.css`; per-project colours in `src/content/projects/*.json`.
- Copy: when Rayan dislikes a line, suggest options first and edit only after Rayan picks.
- Routine: Rayan designed the social media posts only, never credit the identity.

## TECH STACK (approved)

- **Astro (static output)**, content collections, plain CSS and small scripts. **Lenis** on the homepage for fine pointers only.
- Motion uses transform and opacity only. Project pages use cross-document view transitions.
- `npm run dev` / `npm run build`. Hosted on Vercel (`vercel.json`); keep the build host-agnostic.

## STRUCTURE

- Pages: Home (`/`), projects (`/work/autorag|dshopper|csc|routine/`, one template: `src/pages/work/[slug].astro`), 404. Old URLs redirect in `vercel.json`, `public/_redirects` and `public/pages/`.
- `src/scripts/site.js` (language, transitions, enlarge) and `home.js` are inlined with `?raw`: plain JavaScript only, no imports.
- **Section approval protocol:** every major section is proposed to Rayan and approved before implementation. Do not build unapproved sections.

## HARD RULES

- Bilingual, Arabic by default: every string is an `{ ar, en }` pair in `src/content/`, rendered with `src/components/T.astro`. CSS logical properties only.
- `prefers-reduced-motion` honored everywhere; content never depends on JS animation.
- No email address on the site; contact goes to WhatsApp. Never the Nojom work email.
- Case-study copy is written from repository evidence (screens, CV, live products) — keep it honest; never fabricate quantitative results. Rayan's interview answers (`docs/redesign/CASE_STUDY_CONTENT_REQUIREMENTS.md`) refine it further when provided.
- Do not touch `legacy/` except to read. Do not commit to `main` — redesign work stays on its own branch until launch.
