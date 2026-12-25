---
id: model:tpc-framework
round: 2
verdict: pass
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 6adc78b3b5f75297
research_hash: e774113184529b5e
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 22
claims_failed: 0
---

## Findings

Round 2. **All round 1 failures are fixed. The Birmingham guide's identification, an inference in the research note, is now confirmed by a library record.**

### The Birmingham guide

- The record at drugsandalcohol.ie for *An adult social care compendium of approaches and tools for organisational change* (April 2015) gives this same flip-book, under download.bham.ac.uk/socsci/hsmc/hsmc-flip-book/, as the document's official address. It names the same four authors.
- The University of Birmingham portal gives the title, the year 2015, the authors in the order the entry uses, and the publisher as the university's Health Services Management Centre.
- Pages 4 and 117 of the flip-book name no author or institution, as the research note says.

### Checks

- **Claims: pass.** All 22 rows count as checked: 18 unchanged rows carry forward, and 4 rows were rechecked.
  - Page 4 (new row): "The purpose of this compendium is to support managers working in adult social care" was found.
  - Page 117 (new source): "Tichy offers an open system model of organisational change management" was found.
  - Clement: the abstract's Ha1 and Ha2 match the reworded ledger claim and entry sentences, and it says both "were not confirmed, by the survey data".
  - Wiley book: Rossman's reference list dates it 1983. Crossref dates the article February 1983. The entry now gives 1983 for both.
- **Coverage: pass.** Every factual sentence has a row. The "School cultures" paragraph was cut.
- **Definition: pass.** Unchanged: names a way of analyzing, its object (an organization facing strategic change), and the three systems. Not circular.
- **Summary: pass.** Unchanged: under 60 words, plain, supported.
- **Sources: pass.** Both guide records match the portal. The Rossman record now has its three authors, as on the report's title page.
- **Filler: pass.** None found.

### Notes (not failures)

- The research note can now drop "by inference" and cite https://www.drugsandalcohol.ie/24303/.
- That library lists the publisher as the Social Care Institute for Excellence and puts the authors in a different order. The university's own record supports the entry.
- "For managers in adult social care" rests on page 4, but the cited record links to page 118.

### Opened this round

- https://www.download.bham.ac.uk/socsci/hsmc/hsmc-flip-book/files/basic-html/page117.html and page4.html (WebFetch, short quotations)
- https://research.birmingham.ac.uk/portal/en/publications/an-adult-social-care-compendium-of-approaches-and-tools-for-organisational-change(94271937-0fd2-44b6-8dcc-160df33d5ba6).html (WebFetch)
- https://www.drugsandalcohol.ie/24303/ (WebFetch)
- https://files.eric.ed.gov/fulltext/ED263109.pdf (read directly)
- OpenAlex abstract for Clement 1997; Crossref record 10.1108/eb038990
- Page 1 of the flip-book could not be fetched
