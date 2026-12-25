---
id: person:alex-bavelas
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 4048e09669907af0
research_hash: 84aead6af27b9235
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 31
claims_failed: 1
---

## Findings

Round 1. **One ledger row fails. The entry's text is supported by the sources and does not need to change.**

### Failure

1. **Claims (ledger row on Leavitt's groups).** The row "Leavitt tested five-person groups in circle, chain, Y and wheel patterns." gives the location "section VI" and the excerpt "to explore experimentally the relationship between the behavior of a small group and the pattern of communication". That phrase is in Section I, not Section VI, and says nothing about five people or the four patterns. The claim is true; the abstract supports it. Change the row to:
   - location: "abstract", excerpt: "Five groups of undergraduates, five to a group, were run in each pattern."
   - The four pattern names are also in the abstract: "in the order Circle, Chain, Y, Wheel". Add this as a second row with the claim "Leavitt's four patterns were circle, chain, Y, and wheel."

### Checks

- **Claims: fail.** All rows were checked against opened sources; one failed (above). The Wikipedia rows and the 1948 abstract were read as full source text. The Leavitt, Borgatti, Boldi and Vigna, and MIT rows were checked through WebFetch, which returns short quotations and paraphrase.
- **Coverage: pass.** Every factual sentence traces to a ledger row. Birth, death, and roles are in `fact_sources` and supported.
- **Definition: pass.** Says who Bavelas was, the field, and the subject studied.
- **Summary: pass.** Under 60 words, plain, supported.
- **Sources: pass.** All seven exist. Crossref confirms the 1948, 2009, and 2014 articles; the MIT record confirms the thesis title, adviser, department, and year.
- **Filler: pass.** None found.

### Notes (not failures)

- "put forward the first formal measures of centrality": Boldi and Vigna write "the first efforts to define formally centrality indices". Closer wording: "which made the first efforts to define centrality measures formally in the late 1940s".
- "how far a member can communicate": the source says "how much". "How much" avoids confusion with distance.
- The Wikipedia page contradicts itself on the birth year. Its short description says "b. 1920"; its infobox and lead say December 26, 1913. The entry follows the infobox and lead. The research file should record the conflict.
- For the thesis, only the library record was opened, so `consulted: catalog-record` describes it better than `excerpt`. The research file's schema has no such value for `read`.
- Some excerpts cover only part of their claim, though the sources support the whole: job satisfaction (Leavitt's abstract: "Individuals in the central positions were most satisfied with their jobs"), first psychologist at Harwood, and the 1940s and 1950s (Borgatti).
- Crossref lists the 1948 journal under its later name, *Human Organization*. *Applied Anthropology* is the name Wikipedia's list of works gives.

### Opened this round

- https://en.wikipedia.org/wiki/Alex_Bavelas (read directly)
- https://en.wikipedia.org/wiki/Harwood_research (read directly)
- https://api.openalex.org/works/doi:10.17730/humo.7.3.f4033344851gl053 (read directly)
- https://core.ac.uk/download/16520368.pdf (WebFetch; first 100,000 of 120,000 characters)
- https://www.stats.ox.ac.uk/~snijders/Borgatti_etal_2009.pdf (WebFetch)
- https://arxiv.org/pdf/1308.2140 (WebFetch)
- https://dspace.mit.edu/handle/1721.1/34690 (WebFetch)
- Crossref records for the three article DOIs
