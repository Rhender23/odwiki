---
id: concept:high-performance-work-systems
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: a98e0e1da2e2d972
research_hash: 9941f15e0c0cc697
checks: { definition: pass, claims: fail, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 29
claims_failed: 2
---

## Findings

Method: OpenAlex, Wikipedia, archive.org, and ERIC texts were read directly. Other pages were read through a page-summarizing tool that returned the excerpts in short quotations, not the whole page.


**Failures**

1. Claims (origin of the name). Entry: "Handel and Gittleman cite a 1990 report by the National Center on Education and the Economy for the name." The sentence in the paper says the model "has come to be called high performance because it is also believed to raise productivity" and improve firm competitiveness, with the citation at the very end. The paper does not say the report coined or introduced the name. Replace with: "Handel and Gittleman cite a 1990 report by the National Center on Education and the Economy in making this point." Correct "the naming traced to a national report" in the research file and "trace the naming to the 1990 NCEE report" in the gap note.
2. Summary. "One account traces the name to a 1990 report" has the same fault. Replace with: "The name reflects a belief that these practices raise productivity." Also, "training" in the summary has no ledger row; use "skill-building", as in the body.
3. Claims (Frost). Entry: "Some critics argue that so-called high-performance practices are in fact "mean" or coercive." The source is narrower. It says "A much more critical view of the high performance paradigm has emerged" and then "In some cases, so-called high performance practices are in fact 'mean' or coercive in nature". Replace with: "Ann Frost reports a more critical view: in some cases, so-called high-performance practices are "mean" or coercive [@frost-handbook]." Correct the ledger row to include "In some cases".
4. Coverage (gap contradicted by a source already opened). The gap "Historical link to sociotechnical work design" says "No opened source states the link", and the research file repeats it. The publisher page for Appelbaum and Batt says American team production combines the principles of sociotechnical systems with quality engineering. Fill the gap: add a ledger row with the page's exact wording, and add to the body: "Their team production model combines sociotechnical principles with quality engineering [@appelbaum-batt-1993]." Then remove the gap.

**Checks**

- Definition: pass. It names the kind of thing (a combination of practices) and its features. Raising performance is stated as the purpose, not as a proven effect.
- Claims: all 29 rows were checked. 27 hold; two fail as stated in the entry (items 1 and 3).
- Sources: pass. All eleven exist with matching bibliographic details.
- Filler: pass.

**Notes (not failures)**

- "They see it as combining three areas": the three spheres come from Bélanger and colleagues (2002). Butler and colleagues adopt them as their own framework, so the sentence holds, but crediting the origin would be better: "Drawing on Bélanger and colleagues, they see it as...".
- "A negative effect on workplace stress" can be misread as less stress. The abstract's wording is "a negative impact on both workplace stress and employee evaluations of union performance". It also reports little impact on job satisfaction or attachment, which is worth adding.
- The Jiang abstract also names voluntary turnover and operational outcomes as part of the indirect path.
- The summary does not say what the concept does in Organization Development.

**Opened**

- https://api.openalex.org/works/doi:10.1109/picmet.1999.808126 (also the Crossref record)
- https://api.openalex.org/works/doi:10.2307/256741
- https://api.openalex.org/works/doi:10.1111/j.1744-6570.2006.00045.x
- https://api.openalex.org/works/doi:10.5465/amj.2011.0088
- https://api.openalex.org/works/doi:10.1111/j.1744-7941.2011.00012.x
- https://api.openalex.org/works/doi:10.1111/1467-8543.00178
- https://api.openalex.org/works/doi:10.1111/j.1468-005x.2008.00210.x
- https://levyinstitute.org/pubs/wp288.pdf (asked twice)
- https://orca.cardiff.ac.uk/68493/1/Hign_Performance_Management_final.pdf (asked twice)
- https://sk.sagepub.com/hnbk/edvol/embed/hdbk_industrialrelations/chpt/high-performance-work-systems-literature-industrial (asked twice)
- https://www.degruyterbrill.com/document/doi/10.7591/9781501720642/html
