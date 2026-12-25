---
id: person:sheldon-davis
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 203e3ce3ee3f9301
research_hash: 54aeb646088846e0
checks: { definition: pass, claims: fail, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 17
claims_failed: 2
---

## Findings

Checked all 17 ledger rows; 2 failed. The living-person rules were applied strictly.

### Living-person check

- Private life: nothing found. The entry has no birth date, family, health, finances, contact details, or photo.
- Career: the only sourced career fact is the 1967 affiliation, "Industrial Relations, TRW Systems Redondo Beach, California". The entry claims no job title, years, education, or leadership of the effort, and lists the first three as gaps. Failures 1 and 2 are the unsupported statements that remain.

### Failures

1. **Claims, summary.** "With [[person:robert-tannenbaum|Robert Tannenbaum]], Davis wrote "Values, Man, and Organizations" (1969) [@worley-2020]." and, in the summary, "In 1969, Davis co-wrote a paper on values with Robert Tannenbaum." The opened sources (Springer reference list, Nord abstract) name the co-author only as "S. A. Davis". The research file says the match to Sheldon A. Davis of TRW was made "by name and initial". No opened source makes that match. For a living person this is an unsourced attribution. Open a source that gives the full name or the TRW affiliation for the 1969 paper, and add a ledger row. Otherwise cut the whole Values section, the summary sentence, person:robert-tannenbaum from related, and the worley-2020 and nord-1978 sources.
2. **Summary, coverage.** "Sheldon A. Davis worked in industrial relations at TRW Systems, a California company." The source gives a Redondo Beach address for the author's department. It does not say TRW Systems was a California company. Replace with: "Sheldon A. Davis worked in industrial relations at TRW Systems in Redondo Beach, California, as of 1967."
3. **Claims.** "Walter Nord later said that many of the values the two summarized were worth promoting [@nord-1978]." The Nord abstract says: "In many ways the values summarized by Tannenbaum and Davis ... are values I would like to promote." That is not a statement that many (some, but not all) of the values are worth promoting. If the section stays, replace with: "Walter Nord later said that in many ways the values the two summarized were ones Nord would like to promote [@nord-1978]."

### Verified

- Definition: names Davis by the 1967 article and affiliation; both are in the article record.
- Claims: 8 davis-1967 rows match the Crossref and OpenAlex record. The 5 vollmer-1968 rows match printed pp. 19-21 and note 6. The other 2 nord-1978 rows match.
- Sources: all four exist and match their descriptions.
- Filler: none.

### Notes (not failures)

- "written from the company's industrial relations function" reads more into an affiliation line than it says. Better: "The article lists Davis's affiliation as Industrial Relations, TRW Systems, Redondo Beach, California [@davis-1967]."
- If the Values section is cut, two independent sources remain (davis-1967 and vollmer-1968), though the report relies partly on the article.
- The research file carries an unverified lead about a later employer. It is marked unused and is not in the entry. Consider removing it, since this is a living person.

### Opened

- https://api.crossref.org/works/10.1177/002188636700300101 and the OpenAlex record for the same DOI
- https://apps.dtic.mil/sti/pdfs/AD0684168.pdf
- https://link.springer.com/chapter/10.1007/978-3-319-49820-1_25-3
- https://api.openalex.org/works/doi:10.1287/inte.8.2.61 (abstract)
