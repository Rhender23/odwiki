---
id: model:bridges-transition-model
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: f13c7bafdd07632c
research_hash: 9988ffec06400651
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 31
claims_failed: 3
---

## Findings

Round 1. **Three ledger rows fail and two source records are wrong or unconfirmed.** The rest is supported.

### Failures

1. **Claims and sources (paramedic article).** "Joe Copson and Georgette Eaton applied the three phases to newly qualified paramedics moving into primary care, to guide how they might be supported". The article has three authors: Joe Copson, Georgette Eaton, and Kamal R Mahtani.
   - Entry: "Joe Copson and coauthors applied the three phases to newly qualified paramedics moving into primary care, to guide how they might be supported [@copson-eaton-2024]."
   - Source record: `authors: [Joe Copson, Georgette Eaton, Kamal R. Mahtani]`.
   - Ledger claim: "Copson and coauthors applied the model to newly qualified paramedics entering primary care."
2. **Claims (threshold state).** "Bridges called it an in-between phase, a time "when you don't have an identity" [@bridges-interview], and a threshold state between the old life and the new [@bridges-bio]." The firm's biography says "The neutral zone is a threshold state that exists between the old life and the new" in its own narration, not as Bridges's words.
   - Entry: "Bridges called it an in-between phase, a time "when you don't have an identity" [@bridges-interview]. A biography from Bridges's firm calls it a threshold state between the old life and the new [@bridges-bio]."
   - Ledger claim: "The firm's biography calls the neutral zone a threshold state between the old life and the new."
   - The later sentence can then begin "The same biography says the inquiry began with Bridges's own life transitions".
3. **Claims (1980 date).** The excerpt "Transitions: Making Sense of Life's Changes, 1980" was not found on the page in two checks. The claim is true and the entry's sentence can stay. The page says "In 1980, Bill published *Transitions: Making Sense of Life's Changes*". Change the excerpt to: "In 1980, Bill published Transitions: Making Sense of Life's Changes".
4. **Sources (interview record).** `authors: [Tom Peters, William Bridges]` and `year: 2000` are not stated on the page. No interviewer is named; the page says "tompeters.com asks William Bridges". No date is shown. The research file itself calls it undated. Bridges says a book "will be publishing in February of 2001", so about 2000 is only an inference.
   - Change to `authors: [William Bridges]`. Remove `year: 2000`; if the schema requires a year, keep it and say in the research note that it is inferred from the February 2001 remark.
   - Change the research note "Interview with Bridges on Tom Peters's site" to add that the interviewer is not named.

### Checks

- **Claims: fail.** All 31 rows were checked; the three above failed. Wikipedia, Lamm, Aagaard, Copson, and Phillips and Klein were read as source text. The interview, biography, and obituary were checked through WebFetch, which returns short quotations.
- **Coverage: pass.** Every factual sentence has a row. The originator is supported.
- **Definition: pass.** Names an inner process, its three phases, and its difference from change. The unknown origin of "neutral zone" is a gap.
- **Summary: pass.** 49 words, plain, supported.
- **Sources: fail.** See 1 and 4. Crossref confirms the Lamm and the Phillips and Klein records.
- **Filler: pass.** None found.

### Notes (not failures)

- Aagaard's abstract names "James Kotter". The entry's "John Kotter" is right; the research file could note the slip.
- The obituary dates the "Being in Transition" course to 1970, at Mills. Adding it would fix the order of events, which now reads as if the course came after Bridges left. This needs a ledger row.
- Wikipedia says Bridges taught at Mills until 1974, which fits "mid-1970s".

### Opened this round

- https://en.wikipedia.org/wiki/William_Bridges_(author) (read directly)
- https://en.wikipedia.org/wiki/Change_management (read directly)
- https://files.eric.ed.gov/fulltext/EJ1176256.pdf (read directly)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9480563/ (read directly)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC11060825/ (read directly)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9462626/ (read directly)
- https://td.org/content/newsletter/obituary-transition-pioneer-william-bridges (WebFetch)
- https://wmbridges.com/about/william-bridges-bio (WebFetch, twice)
- https://tompeters.com/cool-friends/bridges-william/ (WebFetch)
- Crossref records for the Lamm and the Phillips and Klein DOIs
