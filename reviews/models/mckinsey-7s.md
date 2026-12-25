---
id: model:mckinsey-7s
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: c09edde757c4a678
research_hash: 2a1b0998706f54ff
checks: { definition: pass, claims: fail, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 39
claims_failed: 1
---

## Findings

- Definition: pass. It names a framework, its subject (an organization), and all seven elements. It is not circular and leaves out performance claims. The origin of the "S" naming is covered.
- Claims: fail. All 39 rows were checked; 1 failed.
  1. Failed sentence: "Phil Rosenzweig has objected that studying companies already known to perform well cannot show what makes them perform, as reported by Wikipedia [@wikipedia-7s]." The cited page, "McKinsey 7S Framework", does not mention Rosenzweig, and the excerpt is not in it. The text is in a different Wikipedia article, "In Search of Excellence", under "The halo effect" (it spells the name "Rosenzweigh" in the text and "Rosenzweig" in the reference).
     Add a source, for example `wikipedia-in-search-of-excellence`, https://en.wikipedia.org/wiki/In_Search_of_Excellence, `consulted: full-text`, after opening it, and cite that. The sentence can then stand. Correct the ledger row's source and location, and add the source to `sources_read`. Otherwise cut the sentence.
- Summary: fail. 47 words, but "It is used to look beyond the organization chart." has no ledger row and no citation in the body.
     Replace with: "It is most often used to assess and monitor changes inside an organization." (supported by the existing wikipedia-7s row).
- Sources: fail, only because the Rosenzweig passage is attributed to a page that does not contain it. The five listed sources exist and are described accurately, and `consulted` matches the research file.
- Coverage: fail.
  1. The summary sentence above.
  2. "*In Search of Excellence*, which included the framework, has drawn criticism [@peters-2011; @wikipedia-7s]." Neither source reports criticism of the book. Peters supports only that the book included the framework.
     Replace with: "*In Search of Excellence*, which included the framework [@peters-2011], has drawn criticism [@collins-2024]."
- Filler: pass. None found.

Notes (not failures):
- "Collins says it persists partly because critics and teachers did not examine the actual practices": the abstract says "because", not "partly because". Drop "partly".
- `introduced: 1980` is supported by Peters and listed in `fact_sources`.
- The hospital study's scale ran from 1 to 6, so 3.5 is the midpoint, as the entry says.
- The Peters page and the SAGE entry were checked through a page-summarizing tool that confirmed each passage with short quotations.

URLs opened:
- https://tompeters.com/a-brief-history-of-the-7-s-mckinsey-7-s-model/
- https://sk.sagepub.com/ency/edvol/embed/encyclopedia-of-management-theory/chpt/sevens-framework
- https://pmc.ncbi.nlm.nih.gov/articles/PMC8721990/
- https://api.openalex.org/works/doi: and https://api.crossref.org/works/ for 10.1177/13505076241290454, 10.1186/s12913-021-07402-3
- https://en.wikipedia.org/wiki/McKinsey_7S_Framework
- https://en.wikipedia.org/wiki/In_Search_of_Excellence
