---
id: model:change-curve
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 7f623443f9626707
research_hash: e12711ec321c8f95
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 33
claims_failed: 1
---

## Findings

- Definition: pass. It names a kind of thing (a model), its subject (people's emotional stages), and the setting (organizational change). It is not circular and not defined by effects. The entry states that the idea came from work on dying.
- Claims: fail. All 33 rows were checked; 1 failed.
  1. Failed sentence: "Later, faculty wanted to fit in and asked to join committee work [@rivas-jones-2014]." The source says this only of new hires: "New faculty hires during this period entered a college culture that was deep in accreditation mode and wanting to quickly fit in began to request inclusion in the many committee assignments of the college." The entry reads as if the same faculty who had resisted came around. The ledger row ("later faculty wanted to fit in") has the same error.
     Replace with: "Later, newly hired faculty wanted to fit in and asked to join committee work [@rivas-jones-2014]." Correct the ledger claim to say new faculty hires and start the excerpt at "New faculty hires during this period".
  2. Fix in the same pass: "They describe some faculty claiming to be exempt during a period of denial and others moving back and forth between anger and bargaining". The source does not say these were other people; it says "faculty were moving from the anger stage to the bargaining stage and vice versa."
     Replace with: "They describe some faculty claiming to be exempt during a period of denial, and faculty moving back and forth between anger and bargaining [@rivas-jones-2014]."
- Summary: pass. 48 words, plain, with definition, origin, and dispute. Each part has a ledger row.
- Sources: pass. All five exist, with bibliographic details matching Crossref or OpenAlex (ERIC for Rivas and Jones). `consulted` matches the research file.
- Coverage: pass. Every sentence traces to a ledger row, apart from the wording noted below.
- Filler: pass. None found.

Notes (not failures):
- "often drawn as a curve" has a ledger row only for Menninger. The Holdsworth and Bridgman introduction supports it (it reports Elrod and Tippett noting that most of their 15 models were typically represented as a curve). Add a ledger row.
- Rivas and Jones themselves say the exemption-seeking "can best be described" as bargaining, although they place it within a "denial or frozen state".
- ERIC gives pages 7-11 for Rivas and Jones; the source record has no pages.
- The Holdsworth and Bridgman body text was checked through a page-summarizing tool that confirmed each passage but did not return full verbatim text. The abstract was checked word for word.

URLs opened:
- https://www.emerald.com/jocm/article/38/8/254/1318694/From-coping-with-dying-to-coping-with (first 100,000 of 120,000 characters)
- https://api.openalex.org/works/doi: and https://api.crossref.org/works/ for 10.1108/jocm-05-2025-0479, 10.1108/09534810210429309, 10.1177/0030222817691870
- https://files.eric.ed.gov/fulltext/EJ1140890.pdf and https://eric.ed.gov/?id=EJ1140890
- https://en.wikipedia.org/wiki/Five_stages_of_grief
