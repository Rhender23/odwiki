---
id: concept:espoused-theory-and-theory-in-use
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: aef9f578609a5c4c
research_hash: bccc452ad31a62ff
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 24
claims_failed: 1
---

## Findings

All 24 ledger rows were checked. One fails.

- **Claims: fail (1 row).** houchens-keedy-2009, p. 49. Sentence: "Houchens and Keedy wrote in 2009 that relatively few empirical studies had tested whether the concept holds up [@houchens-keedy-2009]."
  - In this entry "the concept" reads as the espoused theory and theory-in-use distinction. In the article, "this concept" is theories of practice: "Argyris and Schön (1974) first articulated the concept of theories of practice", then "Relatively few empirical studies, however, have explored the legitimacy of this concept".
  - Replace with: "Houchens and Keedy wrote in 2009 that relatively few empirical studies had explored the legitimacy of the related concept of theories of practice [@houchens-keedy-2009]." Correct the ledger claim to match.
- **Coverage: fail.** Sentence: "The distinction also connects to how errors are corrected."
  - It has no citation and no ledger row, and the Clark excerpt that follows does not state the connection.
  - Cut it. Keep: "[[concept:single-loop-learning|Single-loop learning]] changes actions to better satisfy existing values [@clark-2021]."
- **Definition: pass.** Names the kind (two theories of action), then what separates them. "Theory of action" is explained in the next sentence. The gap between stated and actual is not assumed, so it is not too narrow.
- **Summary: pass.** Under 60 words. The 1970s date and both originators are confirmed by Clark and by Houchens and Keedy.
- **Sources: pass.** All five exist and are described accurately.
- **Filler: pass.** None found.

Ledger excerpts that are paraphrases, not real text. The claims are supported, so they are not counted as failed. Replace them in the same fix:
- houchens-keedy-2009, p. 50: "'special cases' of theories of action that are rooted in problems arising in a professional's specific work context"
- argyris-1991, p. 9, the four values: "To remain in unilateral control"; "To maximize "winning" and minimize "losing""; "To suppress negative feelings"; "To be as "rational" as possible"

Notes (not failures):
- The schema "in situation S..." is Argyris and Schön 1974, p. 6, as quoted by Houchens and Keedy. Adding "as quoted by Houchens and Keedy" would be more exact.
- "In Smith's account, effectiveness comes from...": Smith is reporting Argyris (1980). The entry could say so.
- The argyris-1991 passages are on p. 9 of the copy opened, not p. 8.

Opened: https://digitalcommons.wku.edu/context/ed_leader_fac_pubs/article/1002/viewcontent/Theories_of_Practice.pdf ; https://scholar.valpo.edu/cgi/viewcontent.cgi?article=1042&context=mssj ; the argyris-1991 PDF at med.uio.no ; the smith-2013 page at infed.org (all WebFetch) ; https://api.openalex.org/works/doi:10.1108/EUM0000000005395
