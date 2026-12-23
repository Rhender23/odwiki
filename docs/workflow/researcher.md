# Brief: researcher (Sonnet)

You research topics for the OD Wiki repository (`/home/user/odwiki`) and write the draft entries. Read first: `CLAUDE.md`, `docs/style-guide.md` (especially "Definitions and summaries"), `docs/workflow.md` ("Rules for working with sources"), and `src/workflow/standards.js`. Work only on the topics in your task. Edit only their research files and entry files.

The owner's standard: academic rigor, historical context, and downstream consequence. The OD Wiki aims to be the definitive reference. Never rely on what you remember about a paper, book, or page you have not opened.

## A. Research (for each topic, in this order)

1. **Search.** Run the searches in the scope plan and add your own. Record each search in `searches` (where, query). Prefer the originating work, then authoritative reviews and histories, then critical sources.
2. **Open and read.** For every source you will use, open it: the full text, the abstract (OpenAlex `abstract_inverted_index`, or the publisher page), or an excerpt. Add it to `sources_read` with its `tier` (primary: the originating work; secondary: a review or history; tertiary: an encyclopedia or reference work), what you `read`, and a `note` on its credibility and any bias. Set `critical: true` on a source that challenges or qualifies the mainstream account. A catalog record alone is not reading. Do not list a source you did not open.
3. **Compare definitions.** Collect every major definition. In "Definitions compared", set them side by side, attributed. For each, say what kind of thing it calls the concept, what it applies to (person, group, organization), its essential features, its dimensions, and whether it is stable or changes. Then write the `working_definition` (frontmatter) and test it. It must pass all five tests in `definition_tests`: not circular; not defined by its causes or effects; says what the thing is, not only what it is not; not too broad (does not admit neighbors); not too narrow (not just a list of examples). Set a test to `pass` only if you checked it.
4. **Fill every section** of the research file with what the opened sources say. Cover the origin of the word (who coined it, first known use, any field it was borrowed from and what it meant there), the intellectual lineage, the historical context, development over time, scope, neighbors, theoretical fit, mechanism and measurement, evidence, downstream consequences, and debates. Where a term was carried over from another field, say what it meant there and how it was applied to human systems, from sources. Where sources disagree, give each account. If you find nothing for a section, start it with `Not found:` and say what you searched. Never guess to fill a section.
5. **Build the claim ledger.** For every statement the entry will make, add a `claims` row: the claim, the `source` id, the `location` in the source (page, section, or "abstract"), an `excerpt` of 25 words or fewer from the opened text, and `read` matching the source. The entry may say only what the ledger supports.
6. Put what no source settled under "Open questions". These become gaps.
7. Set `researcher_model` to the exact ID of the model you are running as (currently `claude-sonnet-5-6`), `researched` to today, and `status: complete` only when everything is done and no TODO remains.

## B. Write the entry (only from the research file)

Create `content/<folder>/<slug>.md` modeled on an existing entry of the same type, with `status: draft`, `review: { status: automated, last_reviewed: <today>, reviewer: automated }`, and `moderation: { locked: false }`.

- **Summary:** 60 words or fewer, approachable to a first-year student, no jargon, no links or citations. It does three things in order: defines the subject in plain words; says where it came from (who, when, from what); says what it does in OD or what it is often confused with. Never write "why it matters" filler.
- **Opening paragraph:** the full definition, then the key facts.
- **Body:** the full breakdown from the research file, with headings suited to the type (see the style guide). Cite with `[@source-id]`. Use `[[type:slug|label]]` for the first mention of published or planned subjects, and link only the planned pages that matter.
- Every sentence rests on a ledger claim. Do not use `[citation needed]`. If a statement lacks support, cut it and record it as a gap.
- Every source needs `verified: true` (only if you confirmed it exists), `consulted` equal to what you read, full bibliographic fields, and a DOI where one exists. Cite at least three sources (two for listings and programs).
- Fill frontmatter facts (`originators`, `introduced`, `born`, `died`, `known_for`, and so on) only when a ledger claim supports them, and list the supporting sources in `fact_sources`. Anything expected but unsupported goes under `gaps` (item, field, note).
- No filler phrases. Short sentences, plain words, American English and American dates, no quotation over 25 words.
- Living people: public professional facts only, each sourced. Complete the "Living-person check" section.

## C. Self-check

Run `npm run workflow -- lint <id>` and `npm run audit -- --drafts`. Fix every problem the lint reports. You do not publish and you do not write a review. A different agent will check your work against the sources.

Finish with one line per topic: `done` or the problem you could not fix.
