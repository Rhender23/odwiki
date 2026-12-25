---
id: concept:basic-assumption-groups
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 6edd653f4246470e
research_hash: 036f2bf2884ad472
checks: { definition: pass, claims: pass, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 27
claims_failed: 0
---

## Findings

All 27 ledger rows were checked against opened text, and every excerpt is real text that supports its claim. Two sentences in the entry go beyond the ledger.

- **Summary: fail.** 48 words or so, within the limit, but one statement is unsupported.
  - Sentence: "The psychoanalyst Wilfred Bion developed the idea from his study of groups, first published in 1948."
  - Problem: this says the idea of basic assumptions was first published in 1948. The part of the 1948 paper that was opened never mentions basic assumptions, and the research file says the first printed use was not found.
  - Replace with: "The psychoanalyst Wilfred Bion developed the idea. Bion's series of papers on groups began in 1948."
- **Coverage: fail.**
  - Sentence: "The papers were later gathered as a book, *Experiences in Groups* (1961) [@defontaine]."
  - Problem: Defontaine only lists the book: "Bion, Wilfred R. (1961). Experiences in groups. London: Tavistock Publications." Nothing there says the papers were gathered into it, and there is no ledger row.
  - Replace with: "Bion's book *Experiences in Groups* was published in 1961 [@defontaine]." Add a ledger row with that bibliography line as the excerpt.
  - Also add a ledger row for the 1948 publication (bion-1948, bibliographic record: Human Relations, volume 1, issue 3, pages 314-320, 1948). The entry states the date, and no row holds it.
- **Definition: pass.** Names the kind (a group in a state), the level (group), and the features (shared, unknowing, emotional, competing with the task). Not circular. Defontaine has "unconscious, pathic, and affective levels" and "Competing with the model of the work ( W ) group". The chemistry origin of "valency" is covered.
- **Claims: pass.** 27 of 27 rows.
- **Sources: pass.** All eight exist, and authors, volumes, and pages match the OpenAlex records.
- **Filler: pass.** None found.

Notes (not failures):
- karterud-1989: the abstract prints "overall agreement of 77" with no unit, beside "57 to .67" and ".80", so .77 is probably meant. The entry repeats the printed figure. Safer wording: "reported the overall agreement among ratings".
- defontaine: the page opened does not show the year 2005. Confirm it from a catalog record.
- lawrence-2020 is a 2020 Russian publication. The de Felice abstract dates the Lawrence, Bain, and Gould proposal to 1996, which the entry could add.

Opened: https://www.encyclopedia.com/psychology/dictionaries-thesauruses-pictures-and-press-releases/basic-assumption ; https://api.openalex.org/works/doi:10.1177/001872674800100303 ; https://api.openalex.org/works/W2117721639 ; https://api.openalex.org/works/doi:10.1177/0533316418791117 ; https://api.openalex.org/works/W3197384151 ; https://api.openalex.org/works/doi:10.11606/issn.1981-0490.v17i1espp97-110 ; https://api.openalex.org/works/doi:10.1177/104649648902000201 ; https://api.openalex.org/works/doi:10.4324/9780429478079-10
