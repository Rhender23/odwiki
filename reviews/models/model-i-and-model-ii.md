---
id: model:model-i-and-model-ii
round: 1
verdict: pass
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: d4cffc447431985c
research_hash: 1d3c60641df97751
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 34
claims_failed: 0
---

## Findings

Round 1. **Passes.** All 34 ledger rows are supported.

### Checks

- **Claims: pass.** The 1976, 1983, and 2001 abstracts and the Wikipedia tables were read as source text. Clark, Smith, and the 1991 article were checked through WebFetch. All 18 Clark passages were found. For Smith, the reader confirmed each point in short quotes.
- **Coverage: pass.** Every factual sentence traces to a row. Both originators are supported by Smith.
- **Definition: pass.** Names the kind (two models of theory-in-use), explains that term, says it applies to a person's actions, and separates the models by their governing values. When the labels were first used is a stated gap.
- **Summary: pass.** Under 60 words, plain, and supported.
- **Sources: pass.** All seven exist. OpenAlex confirms volume, issue, and first page for the four articles with a DOI. `consulted` matches the research file.
- **Filler: pass.** Findings and opinions are attributed to Clark, Smith, Argyris, or Robinson.

### Notes (not failures)

- "Argyris reported that consultants blamed clients and managers": the passage says they "made attributions about the behavior of" clients and managers. "Made claims about" would be closer to the ledger row.
- "High-level inferences are often formed automatically" was reported on p. 46 of Clark; the ledger says p. 44.
- Smith's page is dated 2001, updated 2013. The entry uses 2013.
- "Rare phenomenon" is Smith's own wording as far as the reader could tell; "Smith describes O-II as a rare phenomenon" would be clearer.
- Robinson's abstract also calls parts of the work controversial and doubts the idea of a generally capable learning organization.

### Opened

- https://api.openalex.org/works/doi:10.2307/2391848
- https://api.openalex.org/works/doi:10.1177/002188638301900204
- https://api.openalex.org/works/doi:10.1108/EUM0000000005395
- https://api.openalex.org/works/doi:10.22543/0796.241.1042
- https://en.wikipedia.org/wiki/Chris_Argyris
- https://scholar.valpo.edu/cgi/viewcontent.cgi?article=1042&context=mssj (WebFetch)
- https://infed.org/dir/chris-argyris-theories-of-action-double-loop-learning-and-organizational-learning/ (WebFetch)
- The University of Oslo copy of "Teaching Smart People How to Learn" listed in the entry (WebFetch)
