---
id: concept:functional-roles-in-groups
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 712c6ed9e4957bf7
research_hash: af71bb7d4f61ad71
checks: { definition: pass, claims: pass, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 32
claims_failed: 0
---

## Findings

**Verdict: fail**, on two first names that no source read supports. Everything else holds.

### Failure

1. Coverage and summary. "Robert Bales" (summary and "Related schemes") and "Meredith Belbin" ("Related schemes") have no ledger row for the first names. The opened sources give only "R. F. Bales" (Book and Galvin, note 44; Heinimäki reference list) and "Belbin, M." (Heinimäki reference list).
   - Summary: "Robert Bales separately described task and social-emotional roles." Replace with "R. F. Bales separately described task and social-emotional roles."
   - Body: "Robert Bales's interaction process analysis offers another way to view group roles". Replace with "R. F. Bales's interaction process analysis offers another way to view group roles".
   - Body: "Meredith Belbin's team roles followed". Replace with "M. Belbin's team roles followed".
   - Add a ledger row for each initial (excerpts: "R. F. Bales, Interaction Process Analysis"; "Belbin, M. (1993). Team roles at work."). Or keep the first names and add rows from a source that is opened and states them.

### Checks

- Definition: passes the five tests. It is a classification of member behavior, at the level of the individual in a group, with three features. The origin of the word "functional" is recorded as a gap.
- Claims: 32 of 32 rows checked, 0 failed. Book and Galvin, Heinimäki, Zwaagstra, and Mudrack and Farrell were read directly. LibreTexts was read through WebFetch: the origin, task, maintenance, and role-list text was returned. For the individual-role definition and the caution against suppression, the tool confirmed the passages but returned paraphrases.
- Summary: 55 words. Fails only on the first name above.
- Sources: all five exist and are described correctly. The Mudrack and Farrell details match OpenAlex.
- Filler: no phrase from `src/lib/quality.js`.

### Notes (not failures)

- "Later summaries describe Bales's two foci" rests on one source. "A later summary describes" is more exact.

### Opened

- https://socialsci.libretexts.org/Bookshelves/Communication/Introduction_to_Communication/Organizational_Communication_-_Theory_Research_and_Practice/08%3A_Teams_in_the_Workplace/8.05%3A_Group_Communication_Roles
- https://files.eric.ed.gov/fulltext/ED113773.pdf
- https://api.openalex.org/works/doi:10.1177/1046496495264005 (abstract)
- https://files.eric.ed.gov/fulltext/EJ1252753.pdf
- https://files.eric.ed.gov/fulltext/ED417056.pdf
