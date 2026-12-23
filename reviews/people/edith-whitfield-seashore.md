---
id: person:edith-whitfield-seashore
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 2e24993a1570bc8b
research_hash: 083269d091f93905
checks: { definition: pass, claims: pass, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 45
claims_failed: 0
---

## Findings

**Verdict: fail on source dates only.** Every statement about Seashore's life and work checked out. The body text needs no change.

1. **lewin-center, `year: 2013`.** The page shows no publication date, copyright line, or update date. The research file says so and takes 2013 from the deaths the page reports. That is an inference: the deaths show only that the page is no older than 2013.
   - Replacement: `year: 2026`, the access year, which is how this wiki already handles an undated page (see research/methods/gestalt-od-practice.md).
   - Research file, lewin-center note: replace "No year is printed; the page reports the 2013 deaths, so the record gives 2013." with "Undated page; the year in the entry is the access year."

2. **cheung-judge-jamieson-uos, `year: 2020`.** No year is printed in the text I could read. The cover says only "April 3rd Version". The year comes from the file's upload stamp, and neither this entry nor its research file says so. The published use-of-self entry uses the same year but discloses it as a gap.
   - Keep `year: 2020` and add the gap: item "Release year of the Global Use of Self research report"; note "The PDF prints no year. The source record uses 2020, from the file's upload date."
   - Research file, cheung-judge-jamieson-uos note: add "No year is printed; 2020 comes from the file's upload stamp."

3. **au-seashore, research note.** "The year comes from the page footer copyright line." I looked for a footer twice and the page text I received has no copyright line or date. A current-year footer would not date the profile anyway.
   - Keep `year: 2026` as the access year. Replace that sentence of the note with "Undated page; the year in the entry is the access year."

No ledger row needs to change.

Source dates that are supported: helgesen-2006 (November 30, 2006, issue 45), bunker-2017 (2017), wapo-edith (published March 3, 2013).

What was verified:
- Claims: 45 of 45 rows checked, 0 failed. Founders page: dates, birthplace, degrees, student body presidency, NTL 1950 to 1959, Beckhard, 1959, 1961 marriage, NTL presidency 1975 to 1980, Morley Segal, Michael Broom, 2001 award. Helgesen: McGregor, the 1954 introduction, the Four Horsepersons, 67 associates, about 200 trainers expelled, equal numbers of four groups. Bunker abstract: all seven statements. Death notice: date, first female president, Bell Telephone Systems, Lewin Institute. AU profile: degrees, Patwell book, USC citation. Use of Self report: the 1997 statement.
- Definition: says who she was, her field, and her role.
- Summary: under 60 words, supported.
- Coverage: every sentence has a ledger row; fact_sources match.
- Filler: none; praise is attributed to Bunker or Helgesen.
- The 1950 and 1954 accounts of her first contact with NTL are both given and attributed, which is correct.

Notes (not failures):
- The founders page dates the AU/NTL master's program to 1980, and the ledger has it. The year could be added to the opening paragraph.
- The death notice says "Lewin Institute for Social Change, Action and Research"; Helgesen says "Lewin Center for Social Change, Action, and Research". The Charles Seashore entry says "The Lewin Center". One name in both entries would help readers.
- The founders page now gives both universities for her degrees, so it supports that sentence alone.

Sources opened (all opened):
- https://www.thelewincenter.org/our-founders/
- https://www.strategy-business.com/article/06499?pg=all
- https://doi.org/10.1007/978-3-319-52878-6_23
- https://legacy.com/obituaries/washingtonpost/obituary.aspx?pid=163398369
- https://www.american.edu/spa/faculty/eseashore.cfm
- https://static1.squarespace.com/static/545a8a95e4b09bbf6a28a9e4/t/5e865a4a317a3367ee0dbce3/1585863302098/UseofSelf_April3V.pdf
