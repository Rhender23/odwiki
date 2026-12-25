---
id: model:adkar
round: 1
verdict: pass
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: a20a44df7a965417
research_hash: 57df0b41a69c2eea
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 28
claims_failed: 0
---

## Findings

Round 1. **Passes.** All 28 ledger rows are supported.

### Checks

- **Claims: pass.** Read as source text: Wikipedia, Abdallah and Mohammad, Phillips and Klein, and the Khachian and Devi abstracts. The two Prosci pages and the EBSCO overview were checked through WebFetch; every excerpt was found. The 1994 date and "He wanted to understand why some changes succeed and others don't" are in a related-article teaser on the Prosci page, as the research file says.
- **Coverage: pass.** Every factual sentence in the body traces to a row. The two conflicting dates are both given and the gap records them.
- **Definition: pass.** Says it is a model, that it applies to one person, and names its five elements. The acronym is explained.
- **Summary: pass.** 52 words, plain. "In the 1990s" fits both dates and the EBSCO overview.
- **Sources: pass.** All eight exist. Crossref confirms the Phillips and Klein, Devi, and Khachian records, apart from the name spellings noted below.
- **Filler: pass.** Prosci's own claims are attributed to Prosci.

### Notes (not failures)

- The first nursing author's name is spelled "Kachian" in the publisher's Crossref record and "Khachian" in the OpenAlex author profile. The article page could not be opened (rate limit, then an unreadable robots.txt), so the printed spelling is unconfirmed.
- Crossref lists the first author of the 2023 review as "Roshini Devi V".
- "A change management company" in the summary has no ledger row. The EBSCO overview supports it: "In 1994, Hiatt founded a group called Prosci to help organizations handle change."
- "Had many advantages" could be "had many advantages over other models", which is what the abstract says.
- The abstract does not explain the Kardex. "A nursing record system" is a gloss.
- Jeff Hiatt is named as creator but `originators` is absent, because no entry exists for Hiatt.

### Opened this round

- https://www.prosci.com/adkar/adkar-model/ (WebFetch)
- https://www.prosci.com/resources/articles/why-the-adkar-model-works (WebFetch)
- https://www.ebsco.com/research-starters/business-and-management/adkar-change-management-model (WebFetch)
- https://en.wikipedia.org/wiki/Change_management (read directly)
- https://files.eric.ed.gov/fulltext/ED564591.pdf (read directly)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9462626/ (read directly)
- https://api.openalex.org/works/doi:10.32598/jccnc.4.4.203 (abstract, read directly)
- https://api.openalex.org/works/doi:10.26463/rjahs.3_2_2 (abstract, read directly)
- Crossref records for the three article DOIs
