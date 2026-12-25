---
id: concept:intervention
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 1020d0c256188e59
research_hash: 4e3b649e133a38b2
checks: { definition: pass, claims: pending, summary: pending, sources: fail, coverage: fail, filler: pass }
claims_checked: 15
claims_failed: 0
---

## Findings

**INCOMPLETE REVIEW, but the failures below are confirmed.** WebFetch returned "budget exhausted" (shared limit), again after a 10-minute wait, and told agents to stop retrying. The sources listed as NOT OPENED were therefore not checked. That is a limit of this review, not evidence of an error in the entry.

Checked 15 of 32 ledger rows; none of those failed. The 17 unchecked rows are not counted as failed.

### Failures

1. **Coverage, contradicted by the source.** "Diagnostic inquiry interferes with the client's thinking [@schein-1995]. Action-oriented inquiry and confrontive inquiry go further; the last can introduce ideas the client has never considered [@schein-1995]." Schein says both diagnostic and action-oriented inquiry interfere with the client's thought process. Only confrontive inquiry goes on to content. Replace with: "Diagnostic inquiry and action-oriented inquiry both interfere with the client's thinking [@schein-1995]. Confrontive inquiry goes further and can introduce ideas the client has never considered [@schein-1995]." Add a ledger row for action-oriented inquiry.
2. **Sources.** svyantek-1999 omits its fourth author. Crossref and OpenAlex list Svyantek, Goodman, Benz, and Julia A. Gard. Add `J. A. Gard` and `issue: "2"`.
3. **Coverage.** "The term ranges from a single question to a designed program [@schein-1995] [@ifhe-od-block3]." No ledger row says this. Replace with: "Some writers apply the term to everything a consultant does [@schein-1995]; others reserve it for a planned sequence of activities [@ifhe-od-block3]."
4. **Coverage.** "Robertson, Roberts, and Porras pooled field studies to test a model of planned change [@robertson-1993]." No ledger row mentions field studies. Replace with: "Robertson, Roberts, and Porras used meta-analysis to test a model of planned change [@robertson-1993]."
5. **Second-hand sources not disclosed.**
   - "Richard Beckhard's definition of OD that year speaks of" becomes "Richard Beckhard's definition of OD that year, as quoted in a SAGE encyclopedia, speaks of".
   - "Blake and Mouton proposed nine categories" becomes "As summarized in a university course text, Blake and Mouton proposed nine categories".

### Not checked (17 rows)

NOT OPENED: herrmann-intervenability (2), wikipedia-intervention-theory (2), sage-od-2008 (1), ifhe-od-block3 (3), bushe-marshak-2009 (3), robertson-1993 full text (2), svyantek-1999 abstract (1; no abstract in OpenAlex or Crossref), etymonline-intervene (3).

### Verified

- Definition: names a kind (action), an actor, and an object; not circular; not defined by results. It rests partly on Herrmann, not opened.
- Claims: all 10 Schein rows and 4 Kolb and Frohman rows; the first Robertson row against its OpenAlex abstract.
- Summary: under 60 words. The Latin origin and Argyris statement rest on sources not opened.
- Filler: none found.

### Notes (not failures)

- OpenAlex dates the Herrmann chapter 2025, pages 143-166; the entry says 2026. Confirm the year.
- The Kolb and Frohman text shows no date; 1970 is inferred from its number, 453-70.
- Schein puts "data gathering is also an intervention" in quotation marks as something people pay lip service to, then argues it must be taken seriously. The entry's sentence is still fair.

### Opened

- https://dspace.mit.edu/bitstream/1721.1/2583/1/SWP-3833-33296503.pdf
- https://archive.org/stream/organizationalde00kolb/organizationalde00kolb_djvu.txt
- https://api.openalex.org/works?search= (Robertson abstract; Herrmann record)
- https://api.openalex.org/works/doi:10.1023/A:1022195209163 and https://api.crossref.org/works/10.1023/A:1022195209163 (records only)
- https://api.openalex.org/works/doi:10.1177/0021886309335070 (abstract; contains none of the ledger excerpts)
