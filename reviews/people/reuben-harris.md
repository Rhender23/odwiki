---
id: person:reuben-harris
round: 2
verdict: pass
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: d15ffbfa148d20e4
research_hash: caedd65b5b716850
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 31
claims_failed: 0
---

## Findings

Carried forward from round 1 (same day, independent Opus reviewer): every ledger row and sentence that round 1 confirmed and that has not changed since. Those sources were not reopened in this round unless listed below. All changed or added text, and every round 1 failure, was checked against the source again.

- **Definition:** pass. Names a kind of scholar and the work done.
- **Claims:** pass. 31 rows: unchanged rows carried forward, changed and added rows checked again. The round 1 failure is fixed.
  - The OpenAlex record lists Reuben T. Harris and Jerry I. Porras, 1978, pp. 298-302. The entry now credits both. The abstract supports the program, the dispersed organization, and the time-series quasi-experimental design.
  - Silverman's article says event design "is based on Dick Beckhard and Reuben Harris's change formula" (dissatisfaction, vision, and first steps against resistance).
- **Summary:** pass. 48 words. "Harris's name is attached to a change formula" is now supported by Silverman.
- **Sources:** pass. silverman-2000 exists and is described correctly: Lori L. Silverman, The Quality Management Forum, Fall 2000, 26(4). Her biography there says she owns a management consulting firm, so "a consultant" is fair. The harris-1978-amp authors and pages are right.
- **Coverage:** pass. The role now reads "as of 1992", which matches the resume. Every sentence traces to a ledger row.
- **Filler:** pass. No stock phrases. Living person: only professional facts.

Notes (not failures):
- The 1978 abstract also reports that the change activities "were relatively weak and resulted in unexpected patterns of change." The entry still leaves out that result.
- `known_for` cites pataki-2020, which links Harris to the formula but does not use the name. Adding silverman-2000 to that field would be closer.

### URLs opened

- https://api.openalex.org/works/doi:10.5465/ambpp.1978.4977153 : authors, year, pages, and abstract found.
- https://www.partnersforprogress.com/Articles/LargeGroupInterventions.pdf : formula wording, title, author, and issue found.
