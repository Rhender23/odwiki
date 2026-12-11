---
id: study:rushton-mining-experiment
round: 2
verdict: fail
reviewed: 2026-12-11
reviewer_model: claude-sonnet-5-5
entry_hash: 995ca641ff2d114e
research_hash: 9f82a2410bec665e
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 20
claims_failed: 0
---

## Findings

Round 2 recheck from scratch. All 20 ledger rows checked; none failed. The entry fails on coverage because two statements in the text have no ledger row and are not supported by the opened sources.

Failures (coverage):
1. "In 1978 Trist held a contract with the National Institute for Occupational Safety and Health to review the results of the Rushton experiment." The OneMine record (OFR-21-79) gives only a publication date of January 1, 1978 and says nothing about when the contract was held. The ledger row for this source has no year. A publication date is not the date of the contract, and the open-file number (21-79) points to a later filing. Remove the year or write "A 1978 NIOSH report by Trist".
2. "A first-year analysis by Dennis Epple, Eric Fidler, and Paul Goodman". The report's authors appear in the source as "D. Epple, E. Fidler, P. Goodman" (the entry's own sources block says so). The first names Dennis and Eric are not in any opened source and have no ledger row. Use the initials or surnames.

Passed:
- Claims: Goodman 1980 (found): north-central Pennsylvania, 1973 presidents agreed to sponsor jointly, labor-management committee with external research team, federal funds, Ford Foundation, 18-month design, delegation to crew, top rate, 75-day committee of 5 union and 3 management, slight productivity improvements, attitudes, safety over three years, Rushton as the example. Epple et al. (found): 1973 entry, outside consultants created autonomous teams, first week of December 1973, no increase in productivity in the first experimental year, "not truly an experimental design" because sections not perfectly matched, "Bosses ... might have wanted to make that section look better". Goodman 1987 KiltHub description (found): "Before beginning it is useful to know the context in which the Rushton project developed" and "Experiments in new forms of work organization have proliferated in the United States since 1970". Trist NIOSH abstract: "review the results of the Rushton Mining experiment" and "uncertainty within the UMWA" found.
- Earlier failures confirmed fixed: the entry no longer ties the 1977 Trist, Susman, and Brown report or the 1981 Trist passage to the mine; the Goodman 1987 source exists and supports its one claim.
- Definition: a quality of work life project at a named mine, with its sponsors and design; acceptable. Summary: 60 words, plain, accurate.
- Sources: all four exist; consulted levels match (the 1987 record is a catalog description, correctly marked excerpt).
- Filler: none.
- Note only: the gap item "Whether Trist, Susman, and Brown (1977) and Trist (1981) describe this mine" names sources and a search question, which rule 9 says should not appear in `item`; phrase it as a plain missing fact.
