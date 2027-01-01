---
id: person:larry-greiner
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: 794f4931d65821f7
research_hash: 74f38ff1dfbaf39d
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 29
claims_failed: 0
---

## Findings

**Failures**

1. **Unsupported superlative.** "Greiner's best-known article, 'Evolution and Revolution as Organizations Grow,' appeared in *Harvard Business Review* in 1972." No ledger row, and no source opened, ranks the article as the best known. Replace "Greiner's best-known article" with "Greiner's article".
2. **The model's pattern has no ledger row.** Summary: "organizations grow through calm phases, each ending in a crisis over how to manage"; body: "Between calmer stretches come revolutions." The article supports the idea but the ledger does not record it. Add a row from `greiner-1998` with the excerpt "Each phase begins with a period of evolution, with steady growth and stability, and ends with a revolutionary period of substantial organizational turmoil and change". Replace the body sentence with: "Each phase begins with steady growth and ends in a revolution, marked by serious upheaval in management practices [@greiner-1998]." In the summary, replace the clause with "a 1972 model saying organizations grow in phases that begin calmly and end in a management crisis".
3. **"Known for" and "Virginia Schein" have no ledger rows.** Wikipedia supports both: its infobox says "Known for Greiner's growth model," and its reading list names Virginia E. Schein as coauthor of *Power and Organization Development*. Add both rows, and add [@wikipedia] after "(1988, with Virginia Schein)".

**Checks**

- Definition: pass. Professor of management and organizations at USC, supported by Wikipedia and USC.
- Claims: every row checked; none failed. Wikipedia and the three journal abstracts were matched in saved text. The HBR copy, USC profile, and Springer page were read through WebFetch and the excerpts were found.
- Summary: pass. Under 60 words and consistent with the sources; reword under item 2.
- Sources: pass. All exist; `consulted` matches.
- Coverage: fail, items 1 to 3.
- Filler: pass.

**Notes (not failures)**

- The exact dates rest on Wikipedia alone. USC confirms only that Greiner is deceased.
- *Consulting to Management* (1983) also had a coauthor, R. O. Metzger, according to the Springer page.

**Opened:** https://en.wikipedia.org/wiki/Larry_E._Greiner ; https://www.marshall.usc.edu/personnel/larry-e-greiner ; https://link.springer.com/10.1007/978-3-319-52878-6_41 ; the HBR reprint PDF at naturalsciences.ucmerced.edu ; https://api.openalex.org/works/doi:10.1177/0021886304270284 ; https://api.openalex.org/works/doi:10.1111/j.1468-2370.2007.00200.x ; https://api.openalex.org/works/doi:10.1111/j.1540-6520.2010.00377.x
