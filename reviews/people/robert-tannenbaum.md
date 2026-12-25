---
id: person:robert-tannenbaum
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 7bbc5729932067d7
research_hash: 5f266ad6adff088f
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 34
claims_failed: 1
---

## Findings

Checked all 34 ledger rows; 1 failed as stated in the entry. The web pages were read through the fetch tool, which gives short quotations and some paraphrase, not whole pages.

### Failures

1. **Claims.** "Nord said that many of them were values worth promoting [@nord-1978]." The Nord abstract says: "In many ways the values summarized by Tannenbaum and Davis ... are values I would like to promote." That is not a statement that many (some, but not all) of the values are worth promoting. Replace with: "Nord said that in many ways they were values Nord would like to promote [@nord-1978]."
2. **Coverage.** "The values in the 1969 paper drew a challenge from a sympathetic reader [@nord-1978]." Nord did not challenge the values, and wrote "I am not suggesting that these values are too idealistic to be achievable." The challenge was to management strategies meant to support them. Replace with: "Walter Nord supported the values in the 1969 paper but questioned the strategies meant to advance them [@nord-1978]." Then use "Nord" in the next sentence.
3. **Coverage.** "With [[person:sheldon-davis|Sheldon Davis]], Tannenbaum wrote ..." The opened sources (Springer reference list, Nord abstract) name the co-author only as "S. A. Davis". The research file says the match to Sheldon A. Davis of TRW was made "by name and initial". Open a source that gives the full name or places the co-author at TRW, and add a ledger row. Otherwise write "With S. A. Davis, Tannenbaum wrote ..." with no link, and drop person:sheldon-davis from related.

### Verified

- Definition: identifies the person by dates, post, and field; each part is in the memorial or the handbook abstract.
- Claims: the other 33 rows match. The 22 memorial rows cover dates, birthplace, degrees, Oklahoma A & M, Navy, Jacoby, 1977 retirement, Western Training Lab, "became known as Sensitivity Training", Pepperdine, NTL, and the publications.
- Summary: 43 words; supported.
- Sources: all five exist and match their descriptions.
- Filler: none.

### Notes (not failures)

- Summary: "a founder of Organization Development" is firmer than the source's "Considered one of the founding fathers of OD". Better: "considered one of the founders of Organization Development".
- "Social, political, and economic changes were needed as well": Nord says "Rather, ... changes are needed". Better: "Nord held that social, political, and economic changes were needed."
- The leadership article is described from the publisher's blurb for the 1973 reprint, not from the 1958 text.

### Opened

- https://senate.universityofcalifornia.edu/_files/inmemoriam/html/RobertTannenbaum.htm
- https://store.hbr.org/product/how-to-choose-a-leadership-pattern-hbr-classic/73311?searchid=0
- https://link.springer.com/chapter/10.1007/978-3-319-49820-1_25-3
- https://dailybruin.com/2003/04/02/anderson-school-professor-dies
- https://api.openalex.org/works/doi:10.1287/inte.8.2.61 (abstract)
