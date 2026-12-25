---
id: person:david-kolb
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 039a2b9b26e07faf
research_hash: 748cc3036b260726
checks: { definition: pass, claims: fail, summary: pending, sources: pending, coverage: fail, filler: pass }
claims_checked: 27
claims_failed: 5
---

## Findings

**INCOMPLETE REVIEW, but the failures below are confirmed.** WebFetch returned "budget exhausted" (shared limit), again after a 10-minute wait, and told agents to stop retrying. The sources listed as NOT OPENED were therefore not checked. That is a limit of this review, not evidence of an error in the entry.

Checked 27 of 42 ledger rows. `claims_failed` counts only confirmed failures; the 15 unchecked rows are not in it.

### Failures

1. **Coverage.** "Kolb taught at the MIT Sloan School from 1965 to 1975, first as assistant and then as associate professor [@kolb-cv-2022]." The CV appointment lines say "Massachusetts Institute of Technology" and do not name Sloan; the ledger says only MIT. Replace with: "Kolb taught at the Massachusetts Institute of Technology from 1965 to 1975, first as assistant and then as associate professor [@kolb-cv-2022]."
2. **Coverage.** "These form the [[model:kolb-learning-cycle|learning cycle]] [@kolb-kolb-2005]." No ledger row says the four modes form a cycle. Add a row with an excerpt from kolb-kolb-2005 that says so. Otherwise use morris-2019, whose abstract refers to "Kolb's experiential learning cycle" and to its concrete experience, reflective observation, abstract conceptualization, and active experimentation, and add a ledger row for it.
3. **Coverage (frontmatter).** `fact_sources.known_for: [weatherhead-kolb]` supports `model:kolb-learning-cycle`. The Weatherhead page does not mention a learning cycle. Replace with `known_for: [morris-2019]` and add the ledger row.
4. **Claims (research file, five rows).** The weatherhead-kolb facts are right, but the ledger excerpts are not the page's words. Replace the excerpts:
   - Knox subjects: "psychology, philosophy, and religion at Knox College"
   - Emeritus: "where he is currently Emeritus Professor of Organizational Behavior"
   - Founding: "an organization that he founded in 1980 to advance research and practice on experiential learning"
   - Best known: "He is best known for his research on experiential learning and learning styles"
   - Honorary degrees: "four honorary degrees recognizing his contributions to experiential learning in higher education"

### Not checked (15 rows)

- kolb-kolb-2005 (10 rows) and miettinen-2000 (4 rows): NOT OPENED. Crossref confirms both works' authors, volume, issue, and pages.
- Kolb and Fry 1975 (CV): not looked up; the entry does not use it.
- When opening kolb-kolb-2005, check whether the definition of learning is quoted there from Kolb (1984). If so, the entry must say it is quoted from the earlier book.

### Verified

- Definition: name, field, and "American" agree with Wikipedia and Weatherhead.
- Claims: degrees, posts, dates, award, and publications agree with the CV; 1939 with Wikipedia; seven stages and contract renegotiation with the working paper; Kayes and Morris with their abstracts.
- Summary: under 60 words. "First stated in 1971" rests on kolb-kolb-2005, not opened.
- Filler: none found.

### Notes (not failures)

- The two MIT ledger excerpts are reformatted. The CV reads "1965-'70 Assistant Professor of Organizational Psychology and Management, Massachusetts Institute of Technology", and likewise "1970-'75 Associate Professor". Other CV rows were checked for fact, not exact wording.
- "Morris also found it unclear": the abstract gives this as the problem behind the review, not a finding. Suggested: "Morris also said it was unclear".
- "a study of goal setting": the CV shows only a title. "an article on goal setting" is safer.
- The working paper text shows no date; 1970 is inferred from its number, 453-70.

### Opened

- https://learningfromexperience.com/about/David-Kolb-2022-curriculum-vitae.pdf
- https://weatherhead.case.edu/executive-education/instructors/david-kolb
- https://en.wikipedia.org/wiki/David_A._Kolb
- https://archive.org/stream/organizationalde00kolb/organizationalde00kolb_djvu.txt
- https://api.openalex.org/works/doi:10.5465/amle.2002.8509336
- https://api.openalex.org/works/doi:10.1080/10494820.2019.1570279
