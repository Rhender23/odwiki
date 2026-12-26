---
id: model:gibb-trust-model
round: 1
verdict: pass
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: f1442eaaec60064b
research_hash: 1bd0f39e2921e9c0
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 34
claims_failed: 0
---

## Findings

Round 1. **Passes.** All 34 ledger rows are supported.

### Checks

- **Claims: pass.** The Eadie, Forward, and Czech abstracts and the Andersen and Guerrero paper were read as source text. The Gibb 1972, Gibb 1961, Gibb 1991, and Franklin pages could only be opened through WebFetch, which confirmed each excerpt or reported the same content in paraphrase. The four fear items and four trust items are in the order the table shows.
- **Coverage: pass.** Every factual sentence traces to a row. The leader passage was checked in context: it describes "the high-trust TORI leader". Franklin's 1978 date and the 1972 article are both reported.
- **Definition: pass.** Says it is a theory, that it covers persons and social systems, and that fear and trust are its central variables. The acronym is explained.
- **Summary: pass.** 46 words, plain. "Psychologist" rests on Franklin.
- **Sources: pass.** All eight exist. OpenAlex confirms the article records, including Gordon L. Forward's first name.
- **Filler: pass.** Gibb's own claims are attributed to Gibb, and the entry says the tests concern the 1961 categories only.

### Notes (not failures)

- The 1972 article's reference list includes Gibb and Gibb, "Emergence therapy: the TORI process in an emergent group" (1968), and "Role freedom in a TORI group" (1969). The TORI name therefore predates 1972. The entry does not say otherwise, but this belongs in the note on the gap "Year the theory was first stated".
- The web copy of the 1972 article misprints some dates in its references (the 1961 article appears as 1981). The entry does not use them.
- Franklin page numbers in the ledger run about one page higher than those WebFetch reported (36 to 39).
- `andersen-1989` is a conference paper (Western Speech Communication Association, February 1989) listed as a report.
- Seashore's foreword ties the Office of Naval Research money to Gibb's first laboratory in group process. The entry's wording is consistent with this but does not say whose work it was.

### Opened this round

- https://www.geocities.ws/toritrust/tori_theory_and_practice.htm (WebFetch, twice)
- https://www.geocities.ws/toritrust/trust.htm (WebFetch)
- https://reagle.org/joseph/2010/conflict/media/gibb-defensive-communication.html (WebFetch)
- https://vtechworks.lib.vt.edu/bitstream/10919/11152/6/Chapter2_FRANKLINK.pdf (WebFetch)
- https://files.eric.ed.gov/fulltext/ED304727.pdf (read directly)
- OpenAlex, read directly: 10.1080/10417948209372524, 10.1080/08824096.2011.541360, 10.1080/01463373.2010.525158 (abstracts); 10.1111/j.1460-2466.1961.tb00344.x (record only)
- Crossref record for 10.1080/08824096.2011.541360
