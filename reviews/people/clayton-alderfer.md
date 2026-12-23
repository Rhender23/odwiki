---
id: person:clayton-alderfer
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: bf40b6e4fefee97e
research_hash: c423e0413b761ada
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 36
claims_failed: 2
---

## Findings

### Problems to fix

1. **"The methods assume that intergroup forces also act on the behavior of the investigators themselves [@alderfer-smith-1982]."** I could not find text of the 1982 article that says this. The DOI leads to JSTOR, which returns no text, and the ERIC abstract does not mention investigators. The claim counts as failed because it could not be checked. **Cut the sentence** and its ledger row.
2. **"In 1982 Alderfer and Ken K. Smith set out a theory and method for studying relations between groups embedded in organizations [@alderfer-smith-1982]. They proposed that basic researchers could reach otherwise unavailable data by adopting methods from action research [@alderfer-smith-1982]."** The ERIC abstract supports a narrower statement: it "Describes how to use certain action research methods to increase researchers' access to intergroup relations" embedded in organizations. "Basic researchers" and "otherwise unavailable data" were not confirmed. Replace both sentences with: "In 1982 Alderfer and Ken K. Smith described how methods from [[concept:action-research|action research]] can give researchers better access to relations between groups embedded in organizations [@alderfer-smith-1982]. They discussed studies in two corporations, one on work groups and one on race relations between Black and White managers [@alderfer-smith-1982]."
   Replace the three alderfer-smith-1982 rows with these two (location "ERIC abstract", read abstract):
   - claim "Alderfer and Smith described using action research methods to increase researchers' access to embedded intergroup relations."; excerpt "Describes how to use certain action research methods to increase researchers' access to intergroup relations"
   - claim "They discussed studies in two corporations, on work group relations and on race relations between Black and White managers."; excerpt "one on work group relations and the other on race relations among Black and White managers"
3. **Source metadata, alderfer-smith-1982.** Change `url` to https://eric.ed.gov/?q=%22Studying+Intergroup+Relations+Embedded+in+Organizations%22&id=EJ265743, which shows the abstract. Keep the DOI. Add `pages: 35-65`.
4. **Source metadata, yale62-alderfer.** `year: 2015` is not on the page, which shows no posting date. The file name "alderfer0916" may mean September 2016, but nothing confirms it. Use `year: 2026`, the year it was read, as the wiki does for other undated pages.

### Leads settled

- Lead 1 (obituary year): upheld, item 4.
- Lead 2 (Ken or Kenwyn): cleared. OpenAlex and ERIC give "Ken K. Smith" for the 1982 article; the 2017 article gives "Kenwyn K. Smith". Both are listed as published.
- Lead 3 (1969 and 1972): cleared. Wikipedia's reference lists give 1969 for the article and "New York: Free Press, 1972" for the book.
- Lead 4 (one study of high school graduates): a note, below.

### Checks

- Definition: pass. It names a person, a field and exact dates.
- Claims: all 36 rows checked. One row could not be confirmed (item 1), and one says more than the text I could open (item 2).
- Summary: pass. 42 words; dates, ERG theory, intergroup work and diagnosis are all supported.
- Sources: all eight exist; authors, titles and years match except in item 4. Fails on items 3 and 4.
- Coverage: fails on items 1 and 2.
- Filler: pass. No stock phrases.

### Notes (not failures)

- "ERG theory has met contrary evidence" rests on one 1980 study. The next sentences give the sample, so it does not mislead. "One early test went against ERG theory" would be more exact.
- The DOI for rauschenberger-1980 also leads to a JSTOR page with no text. ERIC (https://eric.ed.gov/?id=EJ238577) shows most of the abstract and would serve readers better.
- The 1977 abstract also says the intervention was "quite stressful" for all parties. Adding that would balance the paragraph.
- A 1980 report by the same two authors, "Studying Intergroup Relations in Organizations" (https://apps.dtic.mil/sti/pdfs/ADA079907.pdf), says: "Intergroup theory also makes the researcher and research team subject to the same forces they study." It could support the cut sentence in a later revision.

### URLs opened

- https://yale62.org/obituaries/alderfer0916.html : all obituary passages found; no posting date.
- https://journals.sagepub.com/doi/10.1177/0021886317702609 : four themes and death date found.
- https://sk.sagepub.com/ency/edvol/embed/encyclopedia-of-management-theory/chpt/erg-theory : late 1960s, three needs and Maslow passages found; pp. 255-256.
- https://en.wikipedia.org/wiki/ERG_theory : three definitions, frustration passage and 1969 reference found.
- https://en.wikipedia.org/wiki/Clayton_Alderfer : 1962 Yale degree and 1972 book found.
- https://scilit.com/publications/d2397564985880c492ba74ab49a877e3 : abstract of the 1977 article; all four passages supported (the SAGE page would not open).
- https://eric.ed.gov/?q=%22Studying+Intergroup+Relations+Embedded+in+Organizations%22&id=EJ265743 : abstract of the 1982 article (items 1 and 2).
- https://apps.dtic.mil/sti/pdfs/ADA079907.pdf and https://apps.dtic.mil/sti/pdfs/ADA091647.pdf : related Yale reports, 1980.
- https://eric.ed.gov/?id=EJ238577 : 547 graduates and "Both models were disconfirmed" found.
- https://www.researchgate.net/scientific-contributions/John-Rauschenberger-80255992 : same abstract, with three measurements and "modified version of Alderfer's E.R.G. Need Questionnaire".
- https://api.openalex.org/works/doi:10.2307/2392545 and https://api.openalex.org/works/doi:10.2307/2392286 : bylines and issue details; no abstracts.
- Opened without usable text: JSTOR pages for both ASQ articles, the EconBiz record, the Semantic Scholar record and the Scilit record for the 1980 article.
