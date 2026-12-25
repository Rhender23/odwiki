---
id: model:organizational-transitions-model
round: 1
verdict: pass
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 86993c818ebce95b
research_hash: ad393c135045833d
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 18
claims_failed: 0
---

## Findings

Round 1. **Passes.** All 18 ledger rows are supported.

### Checks

- **Claims: pass.** Read as source text: the Wikipedia article, Fung, Evans, Phillips and Klein, the Cummings abstract, and the chapter list. Fung (PDF pp. 3 and 12) and Evans (PDF pp. 5 and 13) match the excerpts and cite Beckhard and Harris at those points. The two Rahschulte rows were checked through WebFetch, which returned short quotations: "Beckhard and Harris suggested present state, transition state, and end state" and "Lewin suggested unfreezing, moving, and refreezing."
- **Coverage: pass.** Every factual sentence traces to a row. Beckhard's view is correctly given as reported by Fung.
- **Definition: pass.** Not circular; names the three states. The origin of the term is not covered in the entry; the research file says no opened source gives it.
- **Summary: pass.** 47 words, plain, supported.
- **Sources: pass.** All seven exist. Crossref confirms the Phillips and Klein and the Cummings records. The missing first date is recorded as a gap.
- **Filler: pass.** The general cautions are marked as general.

### Notes (not failures)

- The first sentence does not say the model applies to organizations. "Describes change in an organization as movement" would add the level.
- The `beckhard-harris-1977` URL and abstract belong to a one-page 1977 item about the book in *Group & Organization Studies* (2(4), p. 516), not to the book. The research file says so; the source record does not.
- "A 2008 paper compared the three states with other phase schemes": the paper lists the schemes together in one paragraph and an exhibit and notes similarities. "Set beside" is closer.
- Evans's "kitchen cabinet" is contrasted with a "formally chosen" council. "Informal" is a fair reading, not Evans's word.

### Opened this round

- https://en.wikipedia.org/wiki/Formula_for_change (read directly)
- https://files.eric.ed.gov/fulltext/ED354590.pdf (read directly)
- https://files.eric.ed.gov/fulltext/ED356533.pdf (read directly)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9462626/ (read directly)
- https://api.openalex.org/works/doi:10.1177/0018726715577707 (abstract, read directly)
- https://api.openalex.org/works/doi:10.1177/105960117700200422 (chapter list, read directly)
- https://www.pmi.org/learning/library/organizational-change-7027 (WebFetch)
- Crossref records for the three article DOIs
