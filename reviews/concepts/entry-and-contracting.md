---
id: concept:entry-and-contracting
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: b7b0bd12adfede7f
research_hash: f66e4bd95b017a6e
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 30
claims_failed: 2
---

## Findings

Checked all 30 ledger rows; 2 failed. Round 1 complete. Pages read through WebFetch were seen as quoted fragments, not as raw text.

### Failures

1. **Claims: wrong attribution.** "The person met first may not be the one who owns the problem [@alvesson-2009]." Alvesson and colleagues are reporting Schein's (1997) typology of clients here, not making their own point. Replace with: "In Edgar Schein's typology, as reported by Alvesson and colleagues, the client met first may not be the one who owns the problem [@alvesson-2009]." Reword the ledger claim to name Schein (1997).
2. **Claims (research file).** The block-2023 row for the three ways has an excerpt that is not the page's words: "three ways consultants get work: being asked in, wanting in, or being sent in". The page says "there are three ways that we get work", then lists asked in, want in, and sent in. Replace the excerpt with "there are three ways that we get work". The entry sentence is correct.
3. **Sources.** mitchell-model has `year: 2026`, and the research file calls the page undated. The page says "Last modified July 14, 2006" and "Copyright 1986-2006 Rex Mitchell". Set `year: 2006` and remove "undated" from the research note.

### Verified

- Definition: names a kind (work by consultant and client) and its two features, entering a relationship and agreeing expectations. Not circular; not defined by results.
- Claims: 8 Kolb and Frohman rows; 4 Schein rows; 4 Weisbord rows, including the "expert" label; the Block goal of contracting; 5 Averbuch rows (pp. 223, 235, 236, 240), with no other author cited for them; 4 Mitchell rows; the Alvesson criticism of Schein's model as the authors' own; and the Havemann row (section 1.5).
- Summary: under 60 words; the 1970 stages and the renegotiation point are supported.
- Coverage: each factual sentence traces to a ledger row.
- Filler: none found.

### Notes (not failures)

- The ledger excerpt "psychological contracting" is too short for its claim. Use: "Contracting involves both the mechanical/legal/financial arrangements, but also psychological contracting".
- Havemann's definition cites Rousseau (1990, 1995). Suggested: "Havemann, drawing on Rousseau, uses the term psychological contract for".
- averbuch-2015: the page headers read "Practices of Dialogic Organization Development"; the chapter is on pp. 219-244. Add `pages: 219-244`.
- Schein's implicit contract appears in a management-consulting example. "such as" covers this, but the setting could be named.
- The Kolb and Frohman text shows no date; 1970 is inferred from its number, 453-70.

### Opened

- https://www.oreilly.com/library/view/handbook-for-strategic/9780814432495/ch5.xhtml
- https://www.oreilly.com/library/view/flawless-consulting-4th/9781394177301/c07.xhtml
- https://jicc.org.il/heb/wp-content/uploads/2016/02/Averbuch-entry.pdf
- https://www.csun.edu/~hfmgt001/odmodel.htm
- https://core.ac.uk/download/47202.pdf
- https://repository.up.ac.za/server/api/core/bitstreams/2e2e3228-f34d-4e25-9fc3-08336818af92/content
- https://archive.org/stream/organizationalde00kolb/organizationalde00kolb_djvu.txt
- https://dspace.mit.edu/bitstream/1721.1/2583/1/SWP-3833-33296503.pdf
- https://api.openalex.org/works/doi:10.1016/j.scaman.2009.05.001 (record only)
