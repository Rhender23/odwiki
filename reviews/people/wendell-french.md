---
id: person:wendell-french
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: b88412870072897b
research_hash: 8859784f5202608f
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 22
claims_failed: 4
---

## Findings

**Failures**

1. **Identity not established (4 ledger rows; also `sources`).** Entry: "Wendell Lowell French (September 29, 1923, to October 12, 2009) ... born in Inman, Nebraska [@dignity-french] [@french-1969]." The funeral listing gives these facts for a Wendell Lowell French but mentions no university, profession, or book. Nothing in it ties that person to the scholar, and the 1969 article gives no life facts. Drop the exact dates, Inman, Everett, the middle name Lowell (also in `aliases`), and the source `dignity-french`.
   The **years** can stay on another source: the Internet Archive catalog heads *Human resources management* (https://archive.org/details/isbn_9780618627035) "French, Wendell L., 1923-2009," and heads the French and Bell textbook "French, Wendell L., 1923-." Add that record as a source (`consulted: catalog-record`), add a ledger row, and point `born` and `died` in `fact_sources` to it.
   Replace the sentence with: "Wendell L. French (1923 to 2009) was a management scholar who wrote about [[concept:organization-development|Organization Development]] [@<catalog-id>] [@french-1969]." Add gaps "Exact dates of birth and death" and "Birthplace."
2. **"American" has no support** in the summary or the opening sentence once the birthplace goes. Cut the word in both places.
3. **"Dale Zand, a former division chair" has no ledger row.** The paper's author note supports it: "Dale Zand chaired the OD Division in 1975." Add the row; the wording can stay.

**Checks**

- Definition: pass. Names the field and subject.
- Claims: all 22 rows checked. Four fail (the funeral listing). The abstracts were matched in saved text; the California Management Review page, Zand, and Coghlan were read through WebFetch and the excerpts were found.
- Summary: pass on length and clarity; cut "American" under item 2.
- Sources: fail, for `dignity-french`. The others exist and are described correctly.
- Coverage: fail, items 2 and 3.
- Filler: pass.

**Opened:** https://www.dignitymemorial.com/obituaries/seattle-wa/wendell-french-8169106 ; https://cmr.berkeley.edu/1969/02/12-2-organization-development-objectives-assumptions-and-strategies ; https://pages.stern.nyu.edu/~dzand/ODC%20-a%20Reflection%20v2.pdf ; https://www.emerald.com/lodj/article/21/1/62/262683/Organization-Development-Behavioral-Science ; https://api.openalex.org/works/doi:10.2307/41164216 ; https://api.openalex.org/works/doi:10.5465/ambpp.1971.4980975 ; https://api.openalex.org/works/doi:10.1177/105649260091004 ; archive.org catalog search, creator French Wendell
