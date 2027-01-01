---
id: person:jay-galbraith
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: 5d3c1a5296121f8a
research_hash: 2d2752d15950ca1b
checks: { definition: pass, claims: fail, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 42
claims_failed: 1
---

## Findings

**Failures**

1. **Wrong person credited (1 ledger row).** Entry: "Mike Beer credits Galbraith with seeing and shaping early matrix organizing in theory and practice." The sentence "It was the early days of matrix organizing which Jay saw, understood, and put into the theory and practice" is in Richard Burton's tribute. In this article each name follows its tribute, so Beer's name line sits just above Burton's text. Beer's own tribute says "Jay's work on matrix organizations was groundbreaking." Replace with: "[[person:michael-beer|Mike Beer]] called Galbraith's work on matrix organizations groundbreaking [@obel-snow-2014]." Give the ledger row that excerpt.
2. **Summary goes beyond the ledger.** "Galbraith also developed the Star Model for fitting strategy, structure, processes, rewards, and people together." No ledger row says the model fits these together; Puranam says it identified five levers. Replace with: "Galbraith also developed the Star Model, which names five levers of design: strategy, structure, process, people, and rewards."

**Checks**

- Definition: pass. Theorist and consultant in organization design, supported by Wikipedia.
- Claims: every row checked; one fails. Wikipedia and the 1974 abstract were matched in saved text. The memorial, handbook, and Burton and Obel excerpts were read through WebFetch. The memorial's attributions to Joyce, Levitt, Puranam, and Van de Ven were checked against the name after each passage and are right.
- Summary: fail, as above.
- Sources: pass. All five exist; `consulted` matches.
- Coverage: fail, for the summary sentence. Every body sentence has a ledger row.
- Filler: pass. Praise is attributed.

**Notes (not failures)**

- `roles` says "Professor, MIT Sloan": Wikipedia gives assistant, then associate professor there. "Faculty member" would be more exact.

**Opened:** https://en.wikipedia.org/wiki/Jay_Galbraith ; https://www.jorgdesign.net/article/download/17953/15717 ; https://link.springer.com/referenceworkentry/10.1007/978-3-319-52878-6_39 ; https://link.springer.com/content/pdf/10.1186/s41469-018-0029-2.pdf ; https://api.openalex.org/works/doi:10.1287/inte.4.3.28
