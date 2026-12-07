# OD Wiki style guide

The voice of the OD Wiki is **approachable business formal**: the tone of a well-edited professional reference. Clear enough for a first-year student, precise enough for a senior practitioner.

## Voice

- Write plainly. Prefer common words: "use" not "utilize", "help" not "facilitate".
- Keep sentences under about 25 words. One idea per sentence.
- Use the active voice where possible.
- Be neutral. Describe; do not praise or promote. "Lewin is often described as..." is fine when sourced. "Lewin was a genius" is not.
- Explain a technical term the first time it appears.
- Use past tense for history and present tense for ideas still in use.
- Avoid hype, filler, and stock phrases.
- Write with the authority of the definitive reference. Do not address the reader by audience ("for students", "for practitioners").
- Never promise what is not yet true: no response times, features, people, or services that do not exist.
- Do not describe machine-readable formats in visible copy. Machines find them through page metadata, robots.txt, the sitemap, and llms.txt.

## Structure of an entry

1. **Summary** (frontmatter, 60 words maximum): what or who this is and why it matters. No links or citations.
2. **Opening paragraph:** expands the summary with key facts.
3. **Sections with `##` headings,** suited to the type:
   - Person: Early life and education (brief), Career, Contributions, Influence and legacy, Assessment.
   - Concept, model, method: Origins, How it works, Use in practice, Limitations and critiques.
   - Organization: History, Work and programs, Influence.
4. **Citations** with `[@source-id]` after the claim they support.
5. **Links** to other entries with `[[type:slug]]` or `[[type:slug|label]]`.

## Sourcing

- At least two independent sources per entry; three or more preferred.
- Prefer original works, peer-reviewed articles, and recognized histories.
- Include DOIs where they exist.
- Where accounts differ, say so and cite each.

## Definitions and summaries

The first sentence of every body defines the subject. It must pass five tests:

1. Not circular: it does not use the term or its near-synonyms to explain itself.
2. Not defined by causes or effects: it says what the thing is, not what produces it or what it produces.
3. Positive: it says what the thing is, not only what it is not.
4. Not too broad: it excludes neighboring things.
5. Not too narrow: it covers every accepted use in the field.

A good definition also names the kind of thing (concept, method, model), its level (individual, group, organization), and its essential features. State where the term is contested or has shifted in meaning, and how it differs from its nearest neighbors.

The summary is under 60 words and approachable. It does three things: define the subject in plain words, say where it came from (who, when, which field), and say what it does in OD or what it is often confused with.

Many OD terms were borrowed from physics, engineering, or biology: field, force, equilibrium, feedback, resistance. For such terms, give the original meaning, who carried it into the social sciences, and how its meaning changed. Say only what sources you read support. Do not assume a term is "everyday" language. Trace it.

Full rules for research and review are in `docs/workflow.md`.

## Citation needed

- Cite only what you have read. A source supports a statement only when you opened the part that says it. Record what you read in `consulted`.
- If a statement is worth keeping but you cannot find a source you can open, put `[citation needed]` right after it. The page shows the flag and asks readers for a source.
- Never fill in a fact, date, or summary of a work from memory.

## Gaps

- Write only what a source supports. Never fill a fact with an estimate or a guess.
- When an entry should have a fact that no source yet supports, leave it out of the text and the infobox, and add it to `gaps` in the frontmatter.
- Write the gap `item` as a short noun phrase, such as "Birth year" or "Year the method was introduced". Use `note` to say what was searched or where an answer may be found.
- Do not mention gaps in the body text. The page lists them under "Not yet confirmed."

## Copyright

- Summarize in original language.
- Quotations: only when the exact wording matters, attributed, and 25 words or fewer.
- Never reproduce assessments, instruments, worksheets, or figures.

## Formatting

- Use "Organization Development" in full at first mention on a page, "OD" after.
- Use American spelling.
- Dates: "1946", "the 1950s", "February 1947".
- Numbers: spell out one to nine; use numerals for 10 and above.


## American English

All visible text uses American English: organization, center, behavior, program, color, analyze, labor, practice (noun and verb), license (noun and verb), judgment, and modeling. Use American dates (for example, December 3, 2026) and American names for institutions and credentials. Keep the spelling inside titles of works, organizations, and quotations exactly as published, even when it is British. Aliases may include a British spelling when people search for it, such as "Organisation Development" for OD.


## Sources with editors

For an edited volume or encyclopedia with no named author, list the editors in the source's `editors` field and leave `authors` empty. Never write "(ed.)" inside `authors`. A source needs at least one author or editor.
