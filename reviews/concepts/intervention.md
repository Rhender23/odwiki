---
id: concept:intervention
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 1020d0c256188e59
research_hash: 4e3b649e133a38b2
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 32
claims_failed: 2
---

## Findings

Checked all 32 ledger rows; 2 failed. Round 1 complete. Pages read through WebFetch were seen as quoted fragments, not as raw text.

### Failures

1. **Claims: overstated.** "Dialogic practice also avoids changes rolled down the hierarchy step by step [@bushe-marshak-2009]." Page 358 says only that, instead of "waterfall interventions" that follow vertical hierarchies, containers where whole systems talk to themselves "are more likely to be advocated in newer OD interventions". Replace with: "Newer OD interventions, they write, are more likely to favor such containers than "waterfall interventions" that follow the hierarchy [@bushe-marshak-2009]." Reword the ledger claim to match and extend its excerpt.
2. **Claims: unsupported date order.** "A later grouping has four families: human process, techno-structural, human resource management, and strategic [@ifhe-od-block3]." The course text does not say this grouping came later. Replace with: "The same text gives another grouping with four families: human process, techno-structural, human resource management, and strategic [@ifhe-od-block3]." Remove "later" from the ledger claim. The ledger excerpt joins headings with ellipses; list the headings as they stand.
3. **Coverage, contradicted by the source.** "Diagnostic inquiry interferes with the client's thinking [@schein-1995]. Action-oriented inquiry and confrontive inquiry go further; the last can introduce ideas the client has never considered [@schein-1995]." Schein says action-oriented inquiry "also interferes with the client's thought process" (p. 12). Only confrontive inquiry goes on to content. Replace with: "Diagnostic inquiry and action-oriented inquiry both interfere with the client's thinking [@schein-1995]. Confrontive inquiry goes further and can introduce ideas the client has never considered [@schein-1995]." Add a ledger row: schein-1995, p. 12, "This intervention also interferes with the client's thought process".
4. **Coverage.** "The term ranges from a single question to a designed program [@schein-1995] [@ifhe-od-block3]." No ledger row says this. Replace with: "Some writers apply the term to everything a consultant does [@schein-1995]; others reserve it for a planned sequence of activities [@ifhe-od-block3]."
5. **Coverage.** "Robertson, Roberts, and Porras pooled field studies to test a model of planned change [@robertson-1993]." No ledger row mentions field studies. Replace with: "Robertson, Roberts, and Porras used meta-analysis to test a model of planned change [@robertson-1993]."
6. **Second-hand sources not disclosed.**
   - "Richard Beckhard's definition of OD that year speaks of" becomes "Richard Beckhard's definition of OD that year, as quoted in a SAGE encyclopedia, speaks of".
   - "Blake and Mouton proposed nine categories" becomes "As summarized in a university course text, Blake and Mouton proposed nine categories".
7. **Sources.** svyantek-1999 omits its fourth author. Crossref and OpenAlex list Svyantek, Goodman, Benz, and Julia A. Gard. Add `J. A. Gard` and `issue: "2"`.
8. **Sources.** herrmann-intervenability has `year: 2026`. Crossref dates the chapter 2025. Set `year: 2025` and add `doi: 10.1007/978-3-031-83512-4_9`.

### Verified

- Definition: names a kind (action), an actor, and an object; not circular; not defined by results. Herrmann's quotation of Argyris (p. 15) supports "enters".
- Claims: all Schein, Kolb and Frohman, Herrmann, Wikipedia, SAGE, Robertson, Svyantek, and etymology rows; Cummings and Worley and Blake and Mouton as reported in the course text (pp. 2, 6); the other two Bushe and Marshak rows (pp. 351, 356).
- Summary: under 60 words; the Latin origin and the 1970 Argyris book are supported.
- Filler: none found.

### Notes (not failures)

- The Kolb and Frohman text shows no date; 1970 is inferred from its number, 453-70.
- Schein puts "data gathering is also an intervention" in quotation marks as something people pay lip service to, then argues it must be taken seriously. The entry's sentence is still fair.

### Opened

- https://arxiv.org/pdf/2607.10322
- https://api.crossref.org/works (Herrmann record)
- https://en.wikipedia.org/wiki/Intervention_theory
- https://sk.sagepub.com/ency/edvol/embed/organization/chpt/organizational-development
- https://www.ifheindia.org/dlp/selflearningmaterial2021/Book/9.3%20Organization%20Development%20Block%203.pdf
- https://top.memberclicks.net/assets/TN_Resource_Library/revisioning%20organizational%20development.pdf
- https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Organizational_Learning_and_Change/Robertson_et_al_1993_Dynamics_of_Planned_Orgl_Change.pdf
- https://link.springer.com/article/10.1023/A:1022195209163
- https://www.etymonline.com/de/word/intervene
- https://dspace.mit.edu/bitstream/1721.1/2583/1/SWP-3833-33296503.pdf
- https://archive.org/stream/organizationalde00kolb/organizationalde00kolb_djvu.txt
- https://api.openalex.org/works?search= (Robertson abstract; Herrmann record)
- https://api.openalex.org/works/doi:10.1023/A:1022195209163 and https://api.crossref.org/works/10.1023/A:1022195209163 (records only)
- https://api.openalex.org/works/doi:10.1177/0021886309335070 (abstract)
