---
id: person:david-kolb
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 039a2b9b26e07faf
research_hash: 748cc3036b260726
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 42
claims_failed: 6
---

## Findings

Checked all 42 ledger rows; 6 failed. Round 1 complete. Pages read through WebFetch were seen as quoted fragments, not as raw text.

### Failures

1. **Claims: definition quoted second-hand.** "Alice Kolb and David Kolb define learning as "the process whereby knowledge is created through the transformation of experience" [@kolb-kolb-2005]." The 2005 article quotes this from Kolb (1984: 41). Replace with: "Learning is "the process whereby knowledge is created through the transformation of experience," in words the 2005 article quotes from Kolb's 1984 book [@kolb-kolb-2005]." In the ledger, change the claim to match and the location from p. 196 to p. 194.
2. **Coverage.** "Kolb taught at the MIT Sloan School from 1965 to 1975, first as assistant and then as associate professor [@kolb-cv-2022]." The CV lines name only the Massachusetts Institute of Technology, not Sloan. Replace with: "Kolb taught at the Massachusetts Institute of Technology from 1965 to 1975, first as assistant and then as associate professor [@kolb-cv-2022]."
3. **Coverage.** "These form the [[model:kolb-learning-cycle|learning cycle]] [@kolb-kolb-2005]." No ledger row. The source supports it, so keep the sentence and add a row: source kolb-kolb-2005, p. 194, excerpt "an idealized learning cycle or spiral".
4. **Coverage (frontmatter).** `fact_sources.known_for: [weatherhead-kolb]` supports `model:kolb-learning-cycle`, but the Weatherhead page does not mention a learning cycle. Replace with `known_for: [kolb-kolb-2005, morris-2019]`.
5. **Claims (research file, five rows).** The weatherhead-kolb facts are right, but the ledger excerpts are not the page's words. Replace the excerpts:
   - Knox subjects: "psychology, philosophy, and religion at Knox College"
   - Emeritus: "where he is currently Emeritus Professor of Organizational Behavior"
   - Founding: "an organization that he founded in 1980 to advance research and practice on experiential learning"
   - Best known: "He is best known for his research on experiential learning and learning styles"
   - Honorary degrees: "four honorary degrees recognizing his contributions to experiential learning in higher education"

### Verified

- Definition: name, field, and "American" agree with Wikipedia and Weatherhead.
- Claims: the other nine kolb-kolb-2005 rows (1971 first statement p. 195; scholars, propositions, and modes p. 194; styles p. 197; inventory p. 196; learning space p. 193); all four Miettinen rows (pp. 55, 57, 70, 71), each the author's own statement; Kolb and Fry 1975 in the CV; degrees, posts, dates, award, and publications in the CV; 1939 in Wikipedia; seven stages and renegotiation in the working paper; Kayes and Morris in their abstracts.
- Summary: under 60 words; the 1971 date is supported.
- Sources: Crossref confirms kolb-kolb-2005 and miettinen-2000.
- Filler: none found.

### Notes (not failures)

- The two MIT ledger excerpts are reformatted. The CV reads "1965-'70 Assistant Professor of Organizational Psychology and Management, Massachusetts Institute of Technology", and likewise "1970-'75 Associate Professor". Other CV rows were checked for fact, not exact wording.
- "Morris also found it unclear": the abstract gives this as the problem behind the review. Suggested: "Morris also said it was unclear".
- "a study of goal setting": the CV shows only a title. "an article on goal setting" is safer.
- The working paper text shows no date; 1970 is inferred from its number, 453-70.

### Opened

- https://ourtlc.commons.gc.cuny.edu/wp-content/blogs.dir/20588/files/2023/01/IMPORTANT-Learning-Styles-and-Learning-Spaces....-Enhancing-Experiential-Learning-in-Higher-Education.pdf
- https://core.ac.uk/download/14903828.pdf
- https://learningfromexperience.com/about/David-Kolb-2022-curriculum-vitae.pdf
- https://weatherhead.case.edu/executive-education/instructors/david-kolb
- https://en.wikipedia.org/wiki/David_A._Kolb
- https://archive.org/stream/organizationalde00kolb/organizationalde00kolb_djvu.txt
- https://api.openalex.org/works/doi:10.5465/amle.2002.8509336
- https://api.openalex.org/works/doi:10.1080/10494820.2019.1570279
