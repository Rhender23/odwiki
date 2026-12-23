---
id: person:peter-vaill
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 115060d8ea08f6bb
research_hash: 3a84191910b5f0b5
checks: { definition: pass, claims: fail, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 33
claims_failed: 3
---

## Findings

### Problems to fix

1. **Summary and first sentence: nationality.** "Peter B. Vaill (1936 to 2020) was an American scholar of..." and "was an American scholar whose work spanned". No ledger row gives a nationality, and none of the five pages asked about it (obituary, both Dent pieces, Wikipedia) states one. Replace "an American scholar" with "a scholar" in both places.
2. **"Vaill later wrote that conventional research to keep validating the characteristics did not interest him [@dent-2020-od]."** "Later" is wrong. Dent puts the statement in the same sentence as the 1972 launch ("when he launched the field...") and gives no later date. Replace with: "Vaill wrote that conventional research to keep validating the characteristics did not interest him [@dent-2020-od]."
3. **"Vaill recommended giving much more weight to process than to content [@dent-2020-od]."** The context is dropped. "The latter" is process, but the passage is about how management teaching divides between content and process. Replace with: "In teaching management, Vaill recommended giving much more weight to process than to content [@dent-2020-od]." Correct the ledger claim in the same way.
4. **Coverage: "A later book was *Spirited Leading and Learning*".** True, but the ledger has no date. Replace with: "A 1998 book was *Spirited Leading and Learning: Process Wisdom for a New Age* [@dent-2020-od]." Add the row: claim "Vaill published Spirited Leading and Learning in 1998."; source dent-2020-od; location "bibliography"; excerpt "Spirited leading and learning: Process wisdom for the new age"; read excerpt.
5. **Coverage: "took up the theme of learning in such a world".** True, but the ledger has no row for the theme. Keep the sentence. Add the row: claim "Learning as a Way of Being is about learning in a world of permanent white water."; source dent-2020-notice; location "post"; excerpt "Learning as a Way of Being: Strategies for Survival in a World of Permanent White Water"; read excerpt.
6. **Source metadata, ccl-2003.** The page credits the interview to editor Stephen Rush. Change `authors: [Center for Creative Leadership]` to `authors: [Stephen Rush]`. Publisher and year (February 2003) are right.

### Leads settled

- Lead 1 (American): upheld, item 1. Lead 2 (theme): true, row missing, item 5. Lead 4 (later book): item 4. Lead 5 ("later wrote"): upheld, item 2. Lead 6 ("the latter"): process, in teaching, item 3.
- Lead 3 (mid-1970s): cleared. The notice says "in the mid-1970s", and the obituary dates the NTL reorganization to 1975.
- Lead 7 ("the subject"): cleared. The subject is whether management is really encouragement, under the heading "Management (i.e., Running an Organization) is En-courag-ing".
- Lead 8 (which essay): cleared. The CCL page names the 1972 essay "Toward a Behavioral Description of High Performing Systems".

### Checks

- Definition: pass. It names a person and the fields of work.
- Claims: all 33 rows checked against opened pages. Three statements fail (items 1 to 3).
- Summary: under 60 words; fails on "American" only.
- Sources: all six exist and titles and years match; fails on the ccl-2003 author only.
- Coverage: fails on items 1, 4 and 5.
- Filler: pass. No padding or stock phrases.

### Notes (not failures)

- Dent's two pieces disagree: the journal article dates the launch of high-performing systems to 1972, the memorial post to a 1982 article. The entry follows the journal article, and the CCL page supports 1972.
- "That view held that...": Dent says Vaill "wondered whether management is, surprisingly, encouragement". "Vaill suggested that..." would be closer.
- The adjectives surprising, novel, messy, costly and recurring describe what Dent calls "whitewater events", the extreme end of turbulence.
- WebFetch shortened some quotations and paraphrased Wikipedia; the claims match, but a few ledger excerpts were not matched word for word.

### URLs opened

- https://pmc.ncbi.nlm.nih.gov/articles/PMC7384792 : all fifteen dent-2020-od passages found (opened twice).
- https://www.legacy.com/us/obituaries/washingtonpost/name/peter-vaill-obituary?id=2014300 : birth, death, degrees, posts, NTL dates and fields found.
- https://ob.aom.org/blogs/eric-dent1/2020/04/05/the-passing-of-the-poet-laureate-of-management-pet : "four horsepersons", three books, CCL board found.
- https://news.stthomas.edu/publication-article/and-happy-i-am-peter/ : chair since 1997 and "his 1996 book" found; no publication date shown, last entries are from spring 2002, so the 2002 date is reasonable.
- https://www.oreilly.com/library/view/leadership-in-action/9781604913637/02_chapter01.html : 1972 essay and "first contemporary description" found.
- https://en.wikipedia.org/wiki/Peter_Vaill : Minnesota psychology degree and 1964 Harvard doctorate found.
