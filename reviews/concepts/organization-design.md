---
id: concept:organization-design
round: 2
verdict: pass
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: d58e94aaca0a81fe
research_hash: c04962a9b96a2651
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 18
claims_failed: 0
---

## Findings

Round 2. The fixes are compared with commit 2d91583, the text round 1 read.

**Checks**

- Claims: pass. 18 rows. All 18 carry forward from round 1, which confirmed them against opened sources. The failed "Columbism" row is gone. The Snow row now gives the section where round 1 found the quotation, and says "draws on" instead of "opens from".
- Sources: pass. `auernhammer-2019` now has pages 1205-1214, which matches Crossref and OpenAlex. The added DOI for `gulati-2012` (10.1002/smj.1975) resolves to that journal, issue, and subject.
- Definition: pass. Unchanged: a deliberate activity, at the level of the organization, with its parts and the work it divides and coordinates. The first use of the phrase is recorded as a gap.
- Summary: pass. 56 words. The new gloss on contingency theory is supported by the Lawrence and Lorsch row.
- Coverage: pass. The body did not change, and every factual sentence traces to a ledger row.
- Filler: pass. None found.

**Notes (not failures)**

- Billinger and Workiewicz also say that a form can be new to researchers if it has not been well described. The entry leaves this out.
- The Simon quotation reaches the entry through Snow, and the entry says so.

**Opened this round**

- https://api.crossref.org/works/10.1002/smj.1975
- https://api.crossref.org/works/10.1017/dsi.2019.126
- https://api.openalex.org/works/doi:10.1017/dsi.2019.126
