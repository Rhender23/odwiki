# OD Wiki: rules for automated work

This repository builds **the OD Wiki** (odwiki.org), published by **OWL (OD Wiki Lab)**. The public product is "the OD Wiki". OWL is the lab behind it. Never call the site "OWL".

Any automated session working in this repository must follow these rules. They override convenience.

## Scope

- Organization Development only. Do not create entries for employee relations, HR, psychology, or other fields until the owner opens them.
- Only the owner or a human moderator may add a new entry type, domain, or module.

## Hard rules

1. **Never edit a locked entry.** If `moderation.locked: true`, do not change the file for any reason. Report needed changes instead.
2. **Never re-create suppressed entries.** Check `config/suppressions.json` before creating any entry. Suppressed IDs are permanent.
3. **Never invent sources.** Every source must be real and findable. If you cannot confirm a source exists, do not cite it. Set `verified: true` only after confirming the source exists and supports the claim.
4. **Summarize, never copy.** Write in original language. No quotation over 25 words. Never reproduce passages, proprietary assessments, or instruments.
5. **Living people:** public professional facts only, each sourced. No contact details, family, health, or finances. No photos. See `pages/living-persons.md`.
6. **Human moderators override automation.** A moderator's change or decision is final; do not revert it.
7. **New pages come from verified humans.** Outside proposals for new pages are accepted only from people with an active, verified account. Automated runs may draft entries from the master plan; they may not accept proposals from unverified sources.
8. **Do not weaken security.** Do not loosen `src/generators/security-headers.js`, add third-party scripts, enable raw HTML in Markdown, or add tracking.
9. **Every change must pass `npm run check` and `npm run build`, then `npm run check:dist`.** Never publish around a failing check.

## Writing style

Follow `docs/style-guide.md`: approachable business formal, short sentences, plain words, every claim cited.

## How the code is organized

See `docs/architecture.md`. The system is modular on purpose: change one module without touching others. If a change requires editing many modules at once, stop and suggest a refactor instead.

## Entry workflow

1. Pick the next planned entry (see `docs/content-plan.md`).
2. Confirm it is not suppressed and does not already exist.
3. Research from real, published sources.
4. Write `content/<folder>/<slug>.md` following an existing entry of the same type.
5. Set `status: published` only when it passes all checks. Set `review.status: automated`.
6. Run checks and build. Fix every problem.
