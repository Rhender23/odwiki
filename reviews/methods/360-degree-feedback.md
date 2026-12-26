---
id: method:360-degree-feedback
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: "claude-opus-5-6"
entry_hash: 11c1dbe5d8a932c7
research_hash: 8578f39fe0401fa3
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 44
claims_failed: 0
---

## Findings

**Failure**

1. **Coverage.** Three first names have no ledger row, and the cited source (Bracken et al.) gives only "Edwards, M. R., & Ewen, A. J." and "Lawler, E. E."
   - "marks Edward Lawler's 1967 article": replace with "marks E. E. Lawler's 1967 article", supported by the reference list; add a ledger row with that entry as the excerpt.
   - "Mark Edwards and Ann Ewen's firm, TEAMS": Wikipedia's reference list, which was read, gives "Edwards, Mark Robert; Ewen, Ann J. (1996). Three Hundred Sixty Degree Feedback". Add a ledger row with that excerpt (source `wikipedia-360`) and cite it after the names, or write "Edwards and Ewen's firm".

**Fix in the same pass (not failures)**

- "One history traces multirater work back to 1920" comes second-hand from Hedge and colleagues as reported by Bracken et al. Replace with: "One history, as reported by Bracken and colleagues, traces multirater work back to 1920".
- The Lawler excerpt reads "identify Lawler's article"; the source reads "identifies Lawler's article".
- `wietrak-2026` lacks its container. The page gives Campbell Systematic Reviews, volume 22, issue 2, doi 10.1177/18911803261451264.
- The first sentence says "several kinds of coworkers", but the second adds customers and suppliers. "several kinds of people who work with them" would cover both.

**Passed**

- Definition: names a method, its level (one person), several rater sources, and return of results; not circular. Origin of the name and the trademark are covered.
- Claims: all 44 rows checked and supported. The 27 rows from Wietrak, Wikipedia, and the OpenAlex abstracts were matched verbatim against the page text. The 17 Bracken rows were confirmed through WebFetch of the article PDF.
- Summary: under 60 words; defines, dates the name, and separates it from appraisal; supported.
- Sources: all nine exist, with authors, years, volumes, and pages matching the OpenAlex or publisher record.
- Filler: none found.

**Opened:** the Bracken et al. PDF at cambridge.org ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13251835/ ; https://en.wikipedia.org/wiki/360-degree_feedback ; OpenAlex records for 10.1017/iop.2016.93, 10.1111/j.1744-6570.2005.514_1.x, 10.1037/0033-2909.119.2.254, 10.1037/0021-9010.83.6.960, 10.1080/0958519042000181223, 10.1002/hrm.3930320211, 10.1186/1472-6920-14-76
