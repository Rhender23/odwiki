# OD Wiki: rules for automated work

# TEMPORARY HOLD (December 3, 2026): READ FIRST

New-entry runs are on hold while the research, write, and review workflow is built. If you are a scheduled content run, write no new entries, publish nothing, and make no commits. Report only that this hold is active. The hold ends when `docs/workflow.md` exists in this repository and this notice is removed. A linking-only run may continue.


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
8. **Do not weaken security.** Do not loosen `src/generators/security-headers.js`, add third-party scripts, enable raw HTML in Markdown, or add tracking. The one approved exception is cookie-free Cloudflare Web Analytics (owner approval, December 3, 2026), controlled by `analytics` in `config/site.json`.
9. **State what is known; mark what is not.** Never guess to fill a fact. If a fact an entry should have cannot be sourced (a birth year, a date, an originator, a current status), leave it out and record it under `gaps` in the entry's frontmatter: `item` (what is missing), `field` (the field it would fill, if any), and `note` (what was searched). Gaps show on the page so editors and readers can supply a source. When a fact is added with a source, remove its gap. Never remove a gap without filling it.
10. **Only what you read can support a claim.** Never rely on what you remember about a paper, book, or page you have not opened in this session. A source supports a statement only if you read the part that says it, and you record what you read in the source's `consulted` field: `full-text`, `abstract`, or `excerpt`. A Crossref or catalog record (`catalog-record`) proves only that a work exists and its bibliographic details. If you cannot open anything that supports a statement, either remove it or keep it and mark it `[citation needed]` right after it. Every `[citation needed]` shows on the page and in the quality report until a human or a later run supplies a source. When you fill in anything without a source you read, mark it. No exceptions.
11. **No filler.** Write like a careful human editor. The `style` check fails the build on stock phrases (list in `src/lib/quality.js`). Do not pad, praise, or generalize beyond the sources.
12. **Every change must pass `npm run check` and `npm run build`, then `npm run check:dist`.** Never publish around a failing check. Then run `npm run audit` and read `docs/quality-report.md`.

## Writing style

Follow `docs/style-guide.md`: approachable business formal, short sentences, plain words, every claim cited. Use American English and American dates. Build foundational, densely connected content first.

## How the code is organized

See `docs/architecture.md`. The system is modular on purpose: change one module without touching others. If a change requires editing many modules at once, stop and suggest a refactor instead.

## Entry workflow

1. Run `npm run links`. Choose entries by the rules in `docs/content-plan.md`: every most-wanted page in `docs/link-report.md` first (pages already pointed to); then Phase 0: Core, top to bottom; then the phases in order.
2. Confirm each is not suppressed and does not already exist.
3. Research from real, published sources.
4. Write `content/<folder>/<slug>.md` following an existing entry of the same type.
5. Link generously: the first mention of any subject that is published or planned gets a `[[type:slug]]` link. Links to planned pages activate automatically when those pages are published.
6. Record a gap for every expected fact you could not source (hard rule 9).
7. Set `status: published` only when it passes all checks. Set `review.status: automated`.
8. Move built IDs to "Built" in `docs/content-plan.md`.
9. Run `npm run links` again and fix every unlinked mention involving the new entries, in both directions, except in locked entries.
10. Check "Open gaps" in `docs/link-report.md`. Fill any gap in the entries you touched when a real source turns up, and remove that gap.
11. Run `npm run audit`. Every new or edited entry must have zero uncited passages, zero long sentences, and zero sources cited in text without a `consulted` value of `full-text`, `abstract`, or `excerpt`. Clear each flag with a source you read, or mark the statement `[citation needed]`, or remove it. Report remaining flags.
12. Run checks and build. Fix every problem.

## Purpose

The OD Wiki is a wiki that humans edit, fill in, and correct. Automation drafts; people complete. Publish what is known and sourced, leave out what is not, and make every omission visible as a gap.

## Directory listings

The `listing` type (folder `content/directory/`) is approved. Follow the rules under "Phase 10: Directory" in `docs/content-plan.md`: free listings only, each based on the organization's own current public page, dated by `last_checked`, with gaps for anything that page does not state.

## Linking runs

A linking run writes no new entries. It runs `npm run links` and `npm run audit`, adds the links listed under "Unlinked mentions", strengthens weakly connected entries with sourced relations or `related` links where genuinely relevant, works down the quality report (confirming existing citations against sources it can open, recording `consulted`, and marking `[citation needed]` where it cannot), rechecks, and commits. It never edits locked entries and never adds a link that is not meaningful.
