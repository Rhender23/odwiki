---
id: concept:cybernetics
round: 1
verdict: pass
reviewed: 2026-12-11
reviewer_model: claude-sonnet-5-5
entry_hash: 81099546647a15d5
research_hash: a9510879a240bdfd
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 50
claims_failed: 0
---

## Findings

- Claims: I opened Wiener (1961, archive.org text, Introduction), Ashby (1956, archive.org scan), Britannica, ASC Macy summary, Scott (2004, UFPE PDF), Beer (1984, via a scanned reprint in Espejo and Harnden), Bowker (BibBase abstract), and Drack and Pouvreau (PMC). 50 of 52 ledger rows were checked against source text; 0 failed. Not independently re-read: the Greek word itself in Wiener (the OCR is garbled; the entry's "Greek word for steersman" matches the readable "which we form from the Greek"), and the Ampere-era detail beyond the quoted Britannica sentence.
- Wording checks flagged by the caller: "Wiener wrote that he and his colleagues decided ... They formed the name" matches Wiener's "we ... decided to call" and "which we form from the Greek". "The term did not date back further than the summer of 1947" matches Wiener p. 12 and is correctly attributed to Wiener, not Britannica. Britannica gives 1948 as the book's date and says that date is "generally accepted as marking the birth" of the field; the entry attributes this to Britannica. The ASC page says Lewin died "shortly before" the third conference and calls him a core group member, as the entry says. The Macy "series of meetings" is Wiener's account of what McCulloch arranged, and is attributed to Wiener. Drack and Pouvreau's "often confused", "ambivalent relationship", and "complementarity" are in the abstract and introduction in their own voice; the "extension rather than a replacement" line is Bertalanffy's (1969) as quoted by them, and the entry says "Bertalanffy described", correctly.
- Note (not a failure): the Beer sentence "every kind of organization had been mapped with the model" comes from Appendix 3, where Beer is summarizing Paul Rubinyi's applications in Canada. Beer did write it, so the claim stands, but adding "in work he reports from Rubinyi" would be more exact. Scott's "specialist sub-discipline" is said of current systems-science circles ("often distinguished as"); the entry's "often treated as" is close enough.
- Definition: the working and entry definitions say what kind of thing it is (a field of study), what it applies to (machines, organisms, social systems), and the essential features (behavior over material, regulation by feedback). Not circular, not too broad or narrow. Word origin (Greek steersman; Ampere's earlier use) is covered.
- Summary: 53 words, plain language, defines, gives the origin, and gives the management use.
- Sources: each exists and matches its description. `consulted` values match the research file (excerpt for Wiener, Ashby, Beer, Drack; full-text for Scott, ASC, Britannica; abstract for Bowker). Beer's URL is the Springer issue page, which lists the paper but not its text; the research file says the text was read in a reprint. Not a failure.
- Coverage: every factual sentence traces to a ledger row; frontmatter originators and introduced (1948) are supported by wiener-1961 and britannica-cybernetics and listed in fact_sources. Gaps are properly recorded.
- Filler: none found.
