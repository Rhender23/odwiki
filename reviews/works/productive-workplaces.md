---
id: work:productive-workplaces
round: 2
verdict: pass
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 43947e6009d90297
research_hash: a4d3e6fa0dc3f678
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 31
claims_failed: 0
---

## Findings

No failures.

- Definition: pass. The first sentence names a book, its author, and its subject. It is not circular. A title has no borrowed technical term to trace.
- Claims: pass. All 31 rows were checked against the source text. This includes the Helgesen passages (the "wise and timeless" and "idiosyncratic" wording refers to the first edition; the history description refers to the reissue; the meeting advice is presented with the new myths chapter), the chapter and case titles, and the Bunker and Alban sentence, which cites only Weisbord (1987).
- Summary: pass. Under 60 words; the 1987 date, the printing business, consulting, Taylor, and "everybody improving whole systems" are all supported.
- Sources: pass. All five exist and match their descriptions; `consulted: excerpt` matches the research file.
- Coverage: pass. Every factual sentence and the listed `fact_sources` trace to the ledger.
- Filler: pass. Praise is attributed to Helgesen. No back-office talk.

Notes (not failures)

- "The book is where a later method first took shape in print" is slightly looser than Flower's "first clearly sketched". The next sentence gives the exact version.
- The synopsis calls the 2012 text the third edition. The entry does not mention a second edition.
- The Powell's page gives neither the year nor the publisher of the 2012 edition. Helgesen gives both (Jossey-Bass, 2012).

Sources opened

All pages were opened with WebFetch, which returns quoted excerpts through a small model, not the raw page.

- weisbord-2012: https://www.powells.com/book/productive-workplaces-dignity-meaning-community-in-the-21st-century-9780470900178 (once)
- helgesen-2012: https://www.strategy-business.com/article/00148f?pg=all (twice)
- flower-1995: https://people.well.com/user/bbear/weisbord.html (twice)
- bunker-alban-2006: https://download.e-bookshelf.de/download/0000/5873/41/L-G-0000587341-0002384863.pdf (twice)
- bartunek-2011: https://core.ac.uk/download/1559242.pdf (three times; first 100,000 characters, which contain every excerpt used)
