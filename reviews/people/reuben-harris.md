---
id: person:reuben-harris
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: bcdcd2a8d87f833f
research_hash: 550379f5741f5c1c
checks: { definition: pass, claims: fail, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 29
claims_failed: 1
---

## Findings

### Failures

1. **Sources and claims: a co-author is missing.** Entry: "Harris assessed a program of several [[concept:organization-development|Organization Development]] (OD) interventions in a large, geographically dispersed organization [@harris-1978-amp]." The OpenAlex record for DOI 10.5465/ambpp.1978.4977153 lists two authors, Reuben T. Harris and Jerry I. Porras. The entry credits the study to Harris alone, in the text and in `sources`.
   - Source record: set `authors: [Reuben T. Harris, Jerry I. Porras]`; add `pages: 298-302`.
   - Replacement: "With Jerry I. Porras, Harris assessed a program of several [[concept:organization-development|Organization Development]] (OD) interventions in a large, geographically dispersed organization [@harris-1978-amp]."
   - Ledger: change the row "Harris studied a multiple-intervention OD program..." to "Harris and Jerry I. Porras studied a multiple-intervention OD program in a large, dispersed organization." Add a row: claim "The study's authors were Reuben T. Harris and Jerry I. Porras."; source harris-1978-amp; location "byline"; excerpt "Reuben T. Harris, Jerry I. Porras"; read abstract.
   - Research file, "Teachers, collaborators, and students": it says Beckhard is the one confirmed collaborator. Add Porras.

2. **Coverage: the name of the formula has no support.** Entry: "It is known as the [[model:beckhard-harris-change-formula|Beckhard-Harris change formula]]." The sentence has no citation and no ledger row, and pataki-2020 never uses that name. The summary's "Harris's name is attached to a change formula" rests on the same missing support.
   - Replacement: "Lori Silverman, a consultant, later called it Beckhard and Harris's [[model:beckhard-harris-change-formula|change formula]] [@silverman-2000]." The summary can then stay as it is.
   - Add the source `silverman-2000`, copied from content/people/kathleen-dannemiller.md (Lori L. Silverman, 2000, "Using Real Time Strategic Change for Strategy Implementation", The Quality Management Forum, 26(4), https://www.partnersforprogress.com/Articles/LargeGroupInterventions.pdf, consulted excerpt).
   - Ledger row: claim "Silverman calls the formula Beckhard and Harris's change formula."; source silverman-2000; location "change formula"; excerpt "is based on Dick Beckhard and Reuben Harris's change formula"; read excerpt.

### Notes (not failures)

- Role: "Professor of Management, Naval Postgraduate School" rests on a February 1992 resume, and nothing later was found. Suggest "Professor of Management, Naval Postgraduate School (as of 1992)" so it does not read as current.
- Assessment: the sentence is accurate, but the same article also calls the formulas "simple but effective practical change management tools". Suggested wording: "Béla Pataki and Katalin Pádár argue that change formulas of this kind are not consistent in their units and express qualitative ideas, but call them simple and effective practical tools [@pataki-2020]."
- The 1978 abstract also reports a result the entry leaves out: the change activities were "relatively weak and resulted in unexpected patterns of change." Suggested addition: "The change activities were relatively weak and led to unexpected patterns of change [@harris-1978-amp]."

### Checks

- Claims: all 29 rows checked; 1 failed (the 1978 study credited to Harris alone).
- Definition: names a kind of person and field; not circular. Pass.
- Summary: under 60 words, but the clause on the formula's name is unsupported until item 2 is fixed. Fail.
- Filler: none; no banned phrases.
- Living person: no birth date, address, family, health, or contact details appear. Pass.

### Sources opened

- https://calhoun.nps.edu/server/api/core/bitstreams/66b7e95e-35ef-4306-9650-853f6b568e72/content: resume dated 2/92. Confirmed the three degrees and years, the 1973 to 1978 posts, the 1978, 1983 to 1985, and 1991 posts at the school, the Tom Peters Group partnership, the Irish Management Institute from 1980, the book (1977, revised 1987), and the journal roles.
- https://epa.oszk.hu/02600/02695/00027/pdf/EPA02695_tmp_2020_2_061-068.pdf: confirmed that Gleicher did not publish the formula, that Beckhard and Harris (1977) cite Gleicher, "Neither of the formulas is dimensionally consistent", and "they express only qualitative concepts".
- https://api.openalex.org/works/doi:10.5465/ambpp.1978.4977153: two authors, pp. 298-302, and the abstract. The DOI page itself was rate limited twice and was not read.
- https://journals.sagepub.com/doi/10.1177/002188637801400313: title, author, MIT Sloan affiliation, 14(3), 382-399, 1978.
- https://journals.sagepub.com/doi/10.1177/002188638101700306: title, author, 17(3), 326-327, 1981. No abstract; the entry says no more than the title does.
- https://www.partnersforprogress.com/Articles/LargeGroupInterventions.pdf: the change formula wording used in item 2.
