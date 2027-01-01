---
id: person:dave-snowden
round: 2
verdict: pass
reviewed: 2027-01-01
reviewer_model: "claude-opus-5-6"
entry_hash: aaf54f0f4465e50f
research_hash: b52f70bcd8478cf4
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 43
claims_failed: 0
---

## Findings

Round 2. Checked every sentence and ledger row changed or added since round 1. No failures.

- Definition: pass. The lead matches the Wikipedia lead: Welsh management consultant and researcher, knowledge management, complexity science, known for developing Cynefin. The 1999 date is in the Cynefin article.
- Claims: pass. All 43 rows counted; 0 failed. New rows confirmed: Snowden in the SenseMaker author list (MDPI page, OpenAlex, and Crossref agree on all ten authors); "Known for the development of" (Wikipedia); self-organizing capabilities (2002 abstract); the Firestone and McElroy reference (Cynefin article). The storytelling research is now placed "while at IBM", as Wikipedia has it. All other rows except those below were matched again.
- Carried forward: 5 ispor-bio rows. These rows are unchanged since round 1 and were not reopened in this round. The round 1 findings text was not available to this reviewer, so the carry-forward rests on the task brief and the diff.
- Summary: pass. 51 words. The last sentence now states a purpose, which the 2003 abstract supports ("to help people make sense of the complexities").
- Sources: pass. The SenseMaker author list is now complete. `known_for` cites both Wikipedia pages that support it.
- Coverage: pass. Each changed sentence has a ledger row. "Questioned whether ... always hold" matches the abstract's challenge to the "universality" of the three assumptions. The SenseMaker paragraph now discloses Snowden as co-author.
- Filler: pass. None found.
- Note (not a failure): the research file gives p. 1637 for French's "saying little that is new". Two readings of the PDF through WebFetch placed it on p. 1638 and p. 1639, so the page is unsettled. The quotation itself is confirmed, and the entry gives no page number.

Opened: https://en.wikipedia.org/wiki/Dave_Snowden, https://en.wikipedia.org/wiki/Cynefin_framework, https://www.mdpi.com/2079-8954/7/2/25, https://link.springer.com/content/pdf/10.1057%2Fjors.2015.21.pdf, the Crossref record for 10.3390/systems7020025, and OpenAlex abstracts for 10.1108/13673270210424639, 10.1147/sj.423.0462, W2193306100.
