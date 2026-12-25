---
id: organization:academy-of-management-odc-division
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 401691c2e1dfedca
research_hash: 3142fd11732d257a
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 18
claims_failed: 1
---

## Findings

All 18 ledger rows were checked. The failure is one missing author, which affects a source record, a ledger row, and a sentence in the entry.

- **Sources: fail.** pavez-2021 lists two authors. Crossref and OpenAlex both list three: Ignacio Pavez, Lindsey Godwin, and Gretchen Spreitzer.
  - Set `authors: [Ignacio Pavez, Lindsey N. Godwin, Gretchen Spreitzer]`. Also add `volume: "57"`, `issue: "4"`, `pages: 459-470`, as OpenAlex gives them.
- **Claims: fail (1 row).** pavez-2021, "Pavez and Godwin argue for building on the field's legacy to develop theory aimed at a better future." The argument is in the abstract, but the third author is left out.
  - Ledger claim: "Pavez, Godwin and Spreitzer argue for building on the field's legacy to develop theory aimed at a better future."
  - Entry sentence: "Ignacio Pavez and Lindsey Godwin wrote in connection with the fiftieth anniversary [@pavez-2021]." Replace with: "Ignacio Pavez, Lindsey Godwin, and Gretchen Spreitzer wrote in connection with the fiftieth anniversary [@pavez-2021]."
  - The Influence section of the research file has the same omission.
- **Definition: pass.** Says what it is (a division of the Academy), who it is made up of, and its domain.
- **Summary: pass.** 49 words. The January 1971 date and the name Organizational Development are in the Academy newsletter.
- **Coverage: pass.** Every sentence traces to a ledger row.
- **Filler: pass.** None found.

Notes (not failures; fix in the same round):
- `fact_sources.founded` cites zand-2009, but Zand's paper states no founding year. It only mentions the 30th anniversary. Use `founded: [aom-2021]`.
- "The Academy states that all of those divisions still exist, though several have changed their names [@aom-2021]." The newsletter credits the passage to the Academy's 1986 anniversary publication, so "today" may mean 1986. Safer: "A passage the Academy reprinted in 2021 from a 1986 anniversary publication says that all of those divisions still existed, though several had changed their names [@aom-2021]."
- aom-call-2027: the cited URL returned a stored copy of the earlier 2026 call (Philadelphia). The 2027 text was confirmed at https://www.aom.org/?p=15252. Use that as the `url`.
- In the 2027 call, flourishing human systems is the division's stated starting point. Closer wording: "Its call for the 2027 meeting in Vienna starts from how organizations can become flourishing human systems [@aom-call-2027]."
- greenwood-2015: footnote 5 confirms the 1971 list. It does not give the January date, which rests on aom-2021 alone.

Opened (WebFetch): https://pages.stern.nyu.edu/~dzand/ODC%20-a%20Reflection%20v2.pdf ; https://aom.org/about-aom/newsletters/academy-news/academy-news/2021/05/21/academy-news-20-may-2021 ; https://core.ac.uk/download/51083283.pdf ; https://odc.aom.org/about-us ; https://www.aom.org/events/annual-meeting/submitting/call-for-submissions/call-for-submissions-odc-scholarly/ ; https://www.aom.org/?p=15252
Opened (direct): OpenAlex records for 10.1177/00218863211049836 and 10.1108/978-1-68123-187-720251010 ; Crossref record for 10.1177/00218863211049836
