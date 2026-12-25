---
id: organization:a-k-rice-institute
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: a548bec5294d2068
research_hash: 2240745f82001a41
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 19
claims_failed: 0
---

## Findings

Round 1. **One sentence says more than its source and has no ledger row.** Every ledger row passes.

### Failure

1. **Coverage (Influence section).** "A doctoral study of the movement followed how the Tavistock method moved to the United States through the institute." No ledger row covers this, and the source does not say "through the institute". Fraher's abstract says the study "follows the exportation of the Tavistock method to the United States and the evolution of the A. K. Rice Institute (AKRI)". These are two separate things. The entry itself dates the first American conference to 1965, four years before the institute.
   - Replace with: "A doctoral study of the movement followed the export of the Tavistock method to the United States and the evolution of the institute."
   - Add a row: claim: "Fraher's study followed the export of the Tavistock method to the United States and the evolution of the institute.", source: fraher-2002, location: "abstract", excerpt: "It follows the exportation of the Tavistock method to the United States and the evolution of the A. K. Rice Institute", read: excerpt
   - Correct the same point in the research file's Influence section ("traces how it carried the Tavistock method in America").

### Checks

- **Claims: pass.** All rows were checked against opened sources; none failed. The Wikipedia page and the Fraher and Lawlor and Sher abstracts were read as full source text. The institute's page, the board statement, and the Rioch selections were checked through WebFetch, which returns short quotations and paraphrase.
- **Coverage: fail.** See above. Every other factual sentence traces to a row. The founding year, status, and website are supported by the institute's page.
- **Definition: pass.** Says what kind of body it is, where, and what it does.
- **Summary: pass.** Under 60 words, supported; the founding is attributed to the institute.
- **Sources: pass.** All six exist. OpenAlex confirms the Lawlor and Sher chapter (Routledge, 2026, pp. 6-18) and the Fraher title and year.
- **Filler: pass.** None. The "largest" claim is attributed to the institute.

### Notes (not failures)

- The board statement shows no date and WebFetch found no title in it. The source record's `year: 2023` and its title come from the file name, which spells it "Acknowledgment". The gap already covers the date.
- The Rioch chapter's footnote names A. Colman and W. Bexton as editors of *Group Relations Reader I*. They could be added to the source record.
- The archives excerpt stops before "American University". The source does name that university's library.
- `founders` is empty although the text names Rioch. No entry for Margaret Rioch exists yet.

### Opened this round

- https://www.akriceinstitute.org/akri (WebFetch)
- https://akri.memberclicks.net/assets/Reparations/AKRI%20Reparation%20Acknowledgment%202023.pdf (WebFetch)
- https://csudh.edu/Assets/csudh-sites/group-relations/documents/preconference-reading/Selections%20from%20Rioch,%201975.pdf (WebFetch, once)
- https://en.wikipedia.org/wiki/Margaret_Rioch (read directly)
- https://api.openalex.org/works/doi:10.22371/05.2002.004 (Fraher abstract, read directly; the dissertation file was not fetched)
- https://api.openalex.org/works/doi:10.4324/9781003732471-2 (abstract, read directly)
