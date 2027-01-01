---
id: study:trw-systems-od
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: 535ace6096a7851d
research_hash: 6df117d8c17118a9
checks: { definition: pass, claims: pass, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 47
claims_failed: 0
---

## Findings

**Must fix (sources)**

1. Source `vollmer-1968` has the wrong title: "R&D Organizational Design Studies Series: Process and Concepts". The report's own documentation page and the Internet Archive record give "Organizational Design - Process and Concepts"; "R&D Studies Series" is the series name. Replace the title with "Organizational Design: Process and Concepts" and, if wanted, add `container: "R&D Studies Series"`.

**Notes (not failures; fix in the same round)**

- "It noted that other factors may have had some influence [@vollmer-1968]." True, but the same sentence of the report goes on to call the effort "the major factor that seems to differentiate TRW Systems from its competitors". Leaving that out makes the report sound more doubtful than it was. Better: "It noted that other factors may have had some influence, but called the effort the major factor that seemed to set TRW Systems apart from its competitors [@vollmer-1968]." Add a ledger row for the second half.
- "The authors depended on access granted by the organizations studied": the source thanks "those who granted us access". Plainer: "The authors were granted access by people in the organizations studied, including TRW Systems."
- The title page names Vollmer "in collaboration with" McAuliffe and Pedersen. Listing all three as authors is acceptable.

**Checks**

- Definition: pass. An Organization Development program inside a named company, with its focus and means.
- Claims: pass. All 47 rows checked. In the Vollmer text, nine excerpts did not match by machine because of scanning errors ("I960", "1V61", "quiekly", "atiend"); each was found by eye and supports its claim. The figures 71, 51, 17.1, 6.9, 500, 6,000, and 11,000 are all in the text.
- Summary: pass. 49 words; the Industrial Relations Department's leading role is described on pp. 125-126.
- Sources: fail, item 1. All five exist, and `consulted` matches the research file.
- Coverage: pass. Each factual sentence traces to a row. `researcher_names` and `setting` are supported.
- Filler: pass.

**Opened (all as direct text)**

- https://api.openalex.org/works/doi:10.1177/002188636700300101
- https://archive.org/stream/DTIC_AD0684168/DTIC_AD0684168_djvu.txt and https://archive.org/metadata/DTIC_AD0684168/metadata
- https://api.openalex.org/works/doi:10.1177/002188636700300407
- https://en.wikipedia.org/wiki/Herbert_A._Shepard
- https://en.wikipedia.org/wiki/TRW_Inc.
