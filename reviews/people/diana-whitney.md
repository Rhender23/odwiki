---
id: person:diana-whitney
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: a9dcceb331461a52
research_hash: 288dbe7f9e57dc47
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 21
claims_failed: 1
---

## Findings

### Failures

1. **Sources: wrong year for the summit book.** The entry dates `ludema-2009` to 2009. The book came out in 2003. The publisher's book page gives the publication date 08/09/2003, and the Wikipedia book list gives Berrett-Koehler, 2003. The 2009 comes only from the web excerpt's footer, "Copyright © 2009, All Rights Reserved."
   - Fix: set `year: 2003`. Rename the id to `ludema-2003` in `sources`, `fact_sources`, the body, and the research file.
   - Body replacement: "Whitney co-wrote its practitioner guide, *The Appreciative Inquiry Summit* (2003), with James Ludema, Bernard Mohr, and Thomas Griffin [@wikipedia-whitney]."
   - Ledger row: claim "The Appreciative Inquiry Summit was published in 2003 by Berrett-Koehler."; source wikipedia-whitney; location "books"; excerpt "Berrett-Koehler Publishers, Inc., 2003" (confirm the exact punctuation on the page); read excerpt.

2. **Coverage: the birth year gap is wrong.** The entry lists "Birth year" as a gap, with the note that encyclopedia pages were searched. The Wikipedia article already in `sources` opens "Diana Whitney (born 1948) is an American author, award-winning consultant and educator."
   - Fix: add `born: 1948` and `fact_sources: born: [wikipedia-whitney]`, and remove the gap. If the editors prefer not to rest a living person's birth year on Wikipedia alone, keep the gap but correct its note to say that Wikipedia gives 1948 and no second source was found.
   - Ledger row: claim "Whitney was born in 1948 and is American."; source wikipedia-whitney; location "lead"; excerpt "Diana Whitney (born 1948) is an American author, award-winning consultant and educator."; read excerpt.
   - Research file: correct "No birth date or birthplace was found", the "Nationality is not stated" sentence, and "Open questions".

3. **Claims: co-authors are missing.** Entry: "Whitney also wrote on appreciative leadership, including *Appreciative Leadership: Focus on What Works to Drive Winning Performance* [@wikipedia-whitney]." The source lists three authors, Diana Whitney, Kae Rader, and Amanda Trosten-Bloom (McGraw-Hill, 2010), and a longer title. The sentence credits Whitney alone.
   - Replacement: "With Kae Rader and Amanda Trosten-Bloom, Whitney wrote *Appreciative Leadership: Focus on What Works to Drive Winning Performance and Build a Thriving Organization* (2010) [@wikipedia-whitney]."
   - Ledger row to replace "Whitney wrote on appreciative leadership.": claim "Whitney, Kae Rader, and Amanda Trosten-Bloom wrote Appreciative Leadership (2010)."; source wikipedia-whitney; location "books"; excerpt "Appreciative Leadership: Focus on What Works to Drive Winning Performance and Build a Thriving Organization"; read excerpt.

### Notes (not failures)

- "social constructionism, the idea that words create worlds" reads as a definition. The chapter says the approach's social constructionist roots suggest that words create worlds. Suggested: "The same chapter places the approach's roots in social constructionism and says these suggest that words create worlds [@stavros-2015]."
- The source record `champlain-whitney` names its author "Champlain College AI Commons". The site is "The Appreciative Inquiry Commons". Spell it out, because "AI" reads as artificial intelligence. The research note "a university AI site" has the same problem.
- The summit definition stays close to the source's wording ("a method for accelerating change by involving a broad range of internal and external stakeholders"). Suggested: "The summit brings many people from inside and outside an organization into the work of change, so that change happens faster [@ludema-2003]."
- The Wikipedia articles disagree on the Taos Institute's founding: 1991 in the article on Whitney, 1993 in the article on Gergen. This entry gives no date, so nothing here is wrong.

### Checks

- Claims: all 21 rows checked; 1 failed (item 3).
- Definition: names a kind of person and the work; not circular. Pass.
- Summary: under 60 words; the 1995 naming, the firm, and the Taos Institute are supported. Pass.
- Filler: none; no banned phrases.
- Living person: only professional facts appear. No family, health, or contact details. Not confused with the poet of the same name. Pass.

### Sources opened

- https://www.positivechange.org/leadership/: confirmed founder and president emeritus, global consulting cooperative, founder of the Taos Institute, founding advisor to the United Religions Initiative, National Institute of Education funding, Saybrook, the three clients, and the Larry Porter Award.
- https://aicommons.champlain.edu/?p=33554: confirmed the Temple Ph.D. in organizational communication and the Larry Porter Award.
- https://en.wikipedia.org/wiki/Diana_Whitney: confirmed the 1970, 1972, and 1980 Temple degrees and the United Religions Initiative role (1995 to 2009). Also gives "born 1948" and the book details used above.
- https://www.bkconnection.com/static/The_Appreciative_Inquiry_Summit_EXCERPT.pdf: confirmed the 1995 naming with Bishop William Swing, the definition of the summit, and the author order. Footer reads 2009.
- https://bkconnection.com/books/title/the-appreciative-inquiry-summit: publication date 08/09/2003.
- https://case.edu/weatherhead/fowler/sites/default/files/2022-07/Appreciative%20Inquiry-%20Organization%20Development%20and%20the%20Strengths%20Revolution.pdf: confirmed the principles credited to Whitney and Trosten-Bloom (2010) and the social constructionist roots.
- https://api.openalex.org/works/doi:10.1177/1476750306070103: confirmed authors, 4(4), 401-418, 2006, and critical theory as a useful lens.
