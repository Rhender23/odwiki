---
id: person:richard-walton
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 0ceb7a4f144c1b19
research_hash: 590c3152ff0a7cd2
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 50
claims_failed: 4
---

## Findings

### Problems to fix

1. **"Among the things a third party can do are [@walton-1968]:" and its four bullets.** The four phrases are real headings, but the report does not present them as things a third party can do. The contents list them in Chapter V under "Implication of the Model of Conflict Management". Third-party functions have their own chapter, Chapter VI, "Confrontations and Strategic Third Party Functions". The body of Chapter V is past the end of the text that could be read, so only the headings support the claim. Replace the lead-in with: "The report's model of conflict management points to four ways to handle conflict [@walton-1968]:" and replace the bullets with:
   - preventing the conflict from igniting [@walton-1968]
   - limiting the form that open conflict takes [@walton-1968]
   - coping differently with its consequences [@walton-1968]
   - removing the issues in dispute [@walton-1968]

   Correct the four ledger rows. For example, claim "The report lists preventing ignition of conflict among the implications of its model of conflict management."; location "contents, Chapter V, section F"; same excerpt. Do the same for the other three.
2. **Source metadata, topeka-pride.** `year: 1990` is not in the document, which shows no author and no date. The text looks back twenty years from 1971, so 1990 is a guess. Use `year: 2026`, the year it was read, as the wiki does for other undated pages.

### Checks

- Definition: pass. It gives the post, the death date and the research interests.
- Claims: all 50 rows checked. The four rows on third-party functions fail (item 1); the other 46 are supported.
- Summary: pass. 45 words, and every statement is supported by the obituary, the MIT Sloan article or the 1985 article.
- Sources: all six exist and are open; fails on the topeka-pride year only.
- Coverage: fails on item 1. Every other sentence traces to a row.
- Filler: pass. No stock phrases.

### Notes (not failures)

- "said that the advantages and risks are considerable": in the article this is about the commitment strategy, not Topeka. Clearer: "Walton named Topeka among the more visible pioneers. Walton said the advantages and risks of the commitment strategy are considerable [@walton-1985]."
- Calling the Topeka document "background notes" in the title is the wiki's description. The document's own title is "Topeka Pride: Twenty Years of Teamwork".
- Whitsett and Yorks are used only for "highly publicized". The entry rightly does not report their conclusions, which the abstract page does not show.
- The obituary's "Victor University, New Zealand" looks like an error. The entry is right to name only the country.

### URLs opened

- https://www.hbs.edu/news/releases/Pages/richard-walton-obituary.aspx : all obituary passages and the three book dates found; dated October 27, 2021.
- https://mitsloan.mit.edu/ideas-made-to-matter/a-classic-negotiation-framework-still-applicable-after-50-years : four sub-processes and assessment found; Dylan Walsh, August 21, 2019.
- https://apps.dtic.mil/sti/pdfs/AD0683785.pdf : third-party, confrontation and two kinds of disagreement passages found; four headings found in the contents only (opened twice).
- https://paisboa.memberclicks.net/assets/aggie-blog/2020/02.14.20/From%20Control%20to%20Commitment%20in%20the%20Workplace.pdf : all eight passages found; March 1985.
- http://moderntimesworkplace.com/DVD_Collection/Whole/TopekaPride.pdf : plant, design group, work groups, pay and Walton's six stages found; no date.
- https://cmr.berkeley.edu/1983/08/25-4-looking-back-at-topeka-general-foods-and-the-quality-of-work-life-experiment/ : "one of the most highly publicized examples" found.
