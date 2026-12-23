---
id: person:charles-seashore
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: e39b5bd5c1a667db
research_hash: 1d98d14d91c1f515
checks: { definition: pass, claims: pass, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 40
claims_failed: 0
---

## Findings

**Verdict: fail on source dates and on two statements with no ledger support.**

1. **lewin-center, `year: 2013`.** The page shows no publication date, copyright line, or update date. The research file says so and takes 2013 from the deaths the page reports. That is an inference: the deaths show only that the page is no older than 2013.
   - Replacement: `year: 2026`, the access year, which is how this wiki already handles an undated page (see research/methods/gestalt-od-practice.md).
   - Research file, lewin-center note: replace "No year is printed; the page reports the 2013 deaths, so the record gives 2013." with "Undated page; the year in the entry is the access year."

2. **cheung-judge-jamieson-uos, `year: 2020`.** No year is printed in the text I could read. The cover says only "April 3rd Version". The year comes from the file's upload stamp, and neither this entry nor its research file says so. The published use-of-self entry uses the same year but discloses it as a gap.
   - Keep `year: 2020` and add the gap: item "Release year of the Global Use of Self research report"; note "The PDF prints no year. The source record uses 2020, from the file's upload date."
   - Research file, cheung-judge-jamieson-uos note: add "No year is printed; 2020 comes from the file's upload stamp."

3. **"Social psychologist" (coverage, summary).** The opening sentence, the summary, and `roles` call him a social psychologist, citing the founders page and the death notice. Neither uses that label. Both say he earned a Ph.D. in social psychology and call him an executive coach and organizational consultant. No ledger row supports the label.
   - Opening sentence: "Charles N. Seashore (June 19, 1932, to January 20, 2013), known as Charlie, was an American organizational consultant and teacher trained in social psychology [@lewin-center] [@sfc-charles]."
   - Second sentence, so the consultant role is not repeated: "He joined the staff of the [[organization:ntl-institute|NTL Institute]] in 1962 [@lewin-center]."
   - `roles`: [Organizational consultant, Executive coach, Faculty member]. "Organization development consultant" is also not the sources' wording.
   - Ledger: existing rows (Ph.D., executive coach and consultant, faculty positions) cover the new wording.

4. **"He joined the NTL Institute in the 1950s as a research assistant" (coverage, summary).** No ledger row gives a date for this. It also reads as if he joined the staff then, while the body says 1962. Both the founders page and the death notice give 1957 for the research assistant post.
   - Summary replacement: "Charles N. Seashore, known as Charlie, was an American organizational consultant trained in social psychology. He first went to the NTL Institute in 1957 as a research assistant. He taught and mentored practitioners of organization development and wrote about how people choose to use themselves in their work, including with his wife, Edie Seashore."
   - Body replacement: "In 1957 he went to Bethel, Maine, as a research assistant at NTL, where he met Edith Whitfield [@sfc-charles]."
   - Ledger: add 1957 to the row "He went to Bethel as a research assistant at NTL" and extend its excerpt to include the words "In 1957" from the notice.

Source dates that are supported: helgesen-2006 (November 30, 2006, issue 45), nash-2014 (June 2014, 50(2), 214-226), sfc-charles (published January 26 to 27, 2013).

What was verified:
- Claims: 40 of 40 rows checked, 0 failed. Founders page: birth, degrees, 1961 Ph.D. under Lippitt, 1962 staff post, 1972 practice and teaching, 1973 medical colleges work, Lewin Center, both books, 2004 award, 2012 chair. Death notice: death, Wilmette, Bethel, 1961 marriage, faculty posts, 40 years of consulting. Helgesen: grandfather and Lewin, first trainer, program director, NIH, Fielding since 1985, both quotations. Nash abstract: all statements. Use of Self report: the 1997 and 2004 statements and the quotation (cited there to Seashore, Shawver, Thompson and Mattare, 2004, p. 44).
- Definition: passes the five tests once the label in point 3 is corrected.
- Filler: none; praise is attributed to Nash.

Notes (not failures):
- The death notice also lists the American University/NTL master's program among his faculty posts. It could be added with a ledger row.
- The founders page spells the chair "Malcom"; the entry's "Malcolm" is the right correction.
- See the note on the Lewin Center's name in the Edith Whitfield Seashore review.

Sources opened (all opened):
- https://www.thelewincenter.org/our-founders/
- https://www.strategy-business.com/article/06499?pg=all
- https://journals.sagepub.com/doi/10.1177/0021886314524917
- https://www.legacy.com/us/obituaries/sfgate/name/charles-seashore-obituary?id=18816463
- https://static1.squarespace.com/static/545a8a95e4b09bbf6a28a9e4/t/5e865a4a317a3367ee0dbce3/1585863302098/UseofSelf_April3V.pdf
