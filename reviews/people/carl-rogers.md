---
id: person:carl-rogers
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: feaf2f272176d9df
research_hash: 7da1f7501d3e6891
checks: { definition: pass, claims: fail, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 33
claims_failed: 1
---

## Findings

Five problems.

### Failures

1. **Summary (unsupported OD link).** "In OD, Rogers is associated with listening with understanding, encounter groups, and helping people solve their own problems." No source ties listening with understanding or encounter groups to OD. The Marginalian essay and the APA page do not discuss OD. Only Crosby (clients solving their own problems) and Zand (non-directive counseling) write about Rogers in accounts of OD.
   Replace with: "Accounts of OD's history credit Rogers with non-directive counseling and with helping clients solve their own problems."
2. **Claims (too narrow).** "Rogers proposed a test for groups: stop the discussion and require each speaker first to restate the previous speaker's ideas and feelings". Rogers's words, as quoted by Popova, are "The next time you get into an argument with your wife, or your friend, or with a small group of friends". It is a test for any argument, not one for groups.
   Replace with: "Rogers proposed a test for an argument with a spouse, a friend, or a small group: stop the discussion and let each person speak only after restating the previous speaker's ideas and feelings [@popova-2025]."
   Ledger: change the row "Rogers suggested groups try the restating rule as an experiment." to: claim "Rogers suggested trying the restating rule in an argument with a spouse, a friend, or a small group."; source popova-2025; location "quotation of Rogers"; excerpt "The next time you get into an argument with your wife, or your friend, or with a small group of friends"; read excerpt.
3. **Coverage (uncited and too broad).** "The findings concern encounter groups in general." This has no citation or ledger row. Roback describes one study of 210 Stanford student volunteers in 18 encounter groups, and the page does not mention Rogers.
   Replace with: "The study followed 210 Stanford University student volunteers in 18 encounter groups [@roback-2000]."
   Ledger row: claim "The study assigned 210 Stanford student volunteers to 18 encounter groups."; source roback-2000; location "body"; excerpt "210 Stanford University student-volunteers were assigned to 18 encounter groups"; read excerpt.
4. **Sources (apa-rogers described wrongly).** The entry gives title "Carl R. Rogers" and year 2026. The page is titled "Carl Rogers, PhD: 1947 APA President" and says "Date created: June 2021".
   Replace with: title "Carl Rogers, PhD: 1947 APA President", year 2021.
5. **Sources (second-hand quotation not recorded).** Rogers's remark on the T-group is known here only through Crosby, whose text gives no citation for it. The `crosby-2017` note in `sources_read` does not say so.
   Replace the note with: "Practitioner's account of OD roots; a family OD lineage, so not neutral. Quotes Rogers on the T-group second-hand and gives no citation for the remark." The entry sentence ("Chris Crosby reports that Rogers called...") is attributed correctly and can stay.

### Checks

- Claims: all 33 rows checked; 1 failed (problem 2).
- Definition: the first sentence names Rogers's field and approach, as Wikipedia and the APA page do. Pass.
- Summary: under 60 words, but see problem 1. Fail.
- Sources: all seven exist; see problems 4 and 5. Fail.
- Coverage: one sentence has no support (problem 3); everything else traces to a row. Fail.
- Filler: none; no banned phrases. Pass.

### Notes (not failures)

- Zand also names Rogers's non-directive counseling among the influences blended into the laboratory method for sensitivity training. That is the strongest OD link found and is worth adding. Suggested: "Zand also names Rogers's non-directive counseling among the influences on the laboratory method used in sensitivity training [@zand-2009]." Ledger row: claim "Zand names Rogers's non-directive counseling among the influences on the laboratory method."; source zand-2009; location "Laboratory Method, p. 4"; excerpt "Carl Rogers' (1961) non-directive counseling"; read excerpt.
- "The American Psychological Association calls Rogers a pioneer in the encounter movement": the phrase is from the citation for its 1973 award. "A 1973 American Psychological Association award citation calls Rogers..." is more exact.
- The research file says the entry tells readers that Roback does not discuss Rogers's own groups. The entry does not say that.
- The research file leaves open whether Rogers worked directly with OD practitioners or the NTL Institute. Consider a gap: "Direct work with Organization Development practitioners or the NTL Institute".
- The DOI page for the 1957 article could not be opened. The ledger excerpt is in the article's opening paragraph, read in a reprint. One library record carries a different abstract, which lists the six conditions.
- Frazier et al. is not cited in this entry.

### Sources opened

- https://en.wikipedia.org/wiki/Carl_Rogers: dates, posts, degrees, "organizations, and other group settings", the four books, and "On Encounter Groups" (1970). No mention of OD or T-groups.
- https://www.apa.org/about/governance/president/carl-r-rogers: founder, person-centered approach, 1947 presidency, 1973 award citation, international work.
- https://www.themarginalian.org/2025/11/11/carl-rogers-communication-breakdowns/: the quoted passages, the 1951 talk, and the "argument with your wife" lead-in.
- https://www.businessexpertpress.com/wp-content/uploads/2023/01/OD-Roots.pdf: both Rogers sentences, with no citations.
- https://www.businessexpertpress.com/books/strategic-organizational-alignment-authority-power-results/: Chris Crosby, copyright 2017, with an "OD Roots" download.
- https://pages.stern.nyu.edu/~dzand/ODC%20-a%20Reflection%20v2.pdf: "Carl Rogers (1961) pioneered non-directive counseling"; revised 2009.
- https://pmc.ncbi.nlm.nih.gov/articles/PMC3330596: 16% and 8% figures, attack or rejection, study design. No mention of Rogers.
- https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_1290454265: details of the 1957 article.
- https://counselling-tutor.s3.eu-west-2.amazonaws.com/CSR%20Documents/The%20Necessary%20and%20Sufficient%20Conditions%20of%20Therapeutic%20Personality%20Change.pdf: reprint with "those elements which are essential if psychotherapeutic change is to ensue".
