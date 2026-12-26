---
id: model:stacey-matrix
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: 25116fd7416df8fc
research_hash: e73ffbd796b60463
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 32
claims_failed: 2
---

## Findings

Round 1. **Fails** on two sentences. All 32 ledger rows were checked; every excerpt was found, but two are misreported.

### Must fix

1. **Claims (wrong attribution).** Entry: "Zimmerman adds that the matrix is not a rigid map of fixed regions [@zimmerman-2001]."
   - What is wrong: this is not Zimmerman's own statement. The aide reports a comment by people at a nonprofit's board-staff retreat who had used a simplified version: "They also commented" that "the matrix did not represent a rigid landscape rather that issues moved from one zone to another".
   - Replace with: "Zimmerman reports that board members and staff who used a simplified version at a retreat did not see it as a rigid landscape, since issues moved from one zone to another [@zimmerman-2001]."
2. **Claims (overstated).** Entry: "The stated concern was that it collapses the paradox of certainty and uncertainty and repeats mainstream management thinking in the language of complexity [@wikipedia-stacey]."
   - What is wrong: the source says the diagram "is easily interpreted in a way that collapses the paradox". The concern is about how it is read. The ledger row drops this too.
   - Replace with: "The stated concern was that it is easily read in a way that collapses the paradox of certainty and uncertainty and so supports mainstream management thinking in the language of complexity [@wikipedia-stacey]."

Correct the matching ledger claims as well.

### Checks

- **Claims: fail.** See items 1 and 2. The other rows support the entry. The 1995 abstract, Wikipedia, and the Jabali article were read as source text. Zimmerman, Mowles, and the frameworks page were checked through WebFetch.
- **Coverage: pass.** Every factual sentence traces to a row. The originator is supported.
- **Definition: pass.** Names the kind (a diagram), what it applies to (decisions), and its two dimensions. Not circular and not defined by effects.
- **Summary: pass.** Under 60 words. "Helped inspire" the simple, complicated, complex sorting rests on Mowles, who calls it a variation on Stacey's idea.
- **Sources: pass.** All six exist. OpenAlex confirms the 1995 and 2014 articles.
- **Filler: pass.**

### Notes (not failures)

- "They scored certainty and agreement on five indicators": the article uses five indicators for each dimension. "Five indicators each" is clearer.
- "Jabali and colleagues found the matrix qualitative and subjective": this is a stated judgment, not a result. "Described" is more accurate.
- "An educational collection": the site does not call itself educational. "An online collection of frameworks" is safer.
- The frameworks page credits the collection to Diane Finegood (2022). The source record and the research note say there is no named author.

### Opened

- https://api.openalex.org/works/doi:10.1002/smj.4250160606
- https://api.openalex.org/works/doi:10.1177/1356389014527885
- https://en.wikipedia.org/wiki/Ralph_D._Stacey
- https://pmc.ncbi.nlm.nih.gov/articles/PMC11469719/
- https://www.nccmt.ca/uploads/media/media/0001/03/219b71c0f7ff72221e90bd4b6b7c537466c18301.pdf (WebFetch)
- https://uhra.herts.ac.uk/id/eprint/4880/1/Complexity_and_evaluation_paper_upload.pdf (WebFetch)
- https://www.complexsystemsframeworks.ca/framework/stacey-matrix (WebFetch)
