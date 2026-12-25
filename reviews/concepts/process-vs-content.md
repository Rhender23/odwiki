---
id: concept:process-vs-content
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 7a7ce54d5df34cad
research_hash: a4c58c46f743882c
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 13
claims_failed: 0
---

## Findings

Checked all 13 ledger rows; none failed. The entry fails on coverage only. Round 1 complete. Pages read through WebFetch were seen as quoted fragments, not as raw text.

### Failures

1. **Coverage.** The opening definition cites schein-2010 and mcelvaney-1967, but no ledger row shows either source saying what content or process means. The Schein interview supports it. Add a ledger row: schein-2010, claim "Schein contrasts human and group processes with the content of what people are working on", excerpt "dealt with the human and group processes rather than the content of what the people were working on". The 1967 chart defines neither term, so drop [@mcelvaney-1967] from that sentence: "Process and content is a distinction between what a group or client is working on and what happens among people as they work on it [@schein-2010]."
2. **Coverage.** "Content is the subject matter of the work." No citation and no ledger row. Replace with: "Content is what the people are working on [@schein-2010]." The row in item 1 supports it.
3. **Coverage.** "Process covers the human and group processes through which the work gets done [@schein-2010]." The source does not say "through which the work gets done". Replace with: "Process covers human and group processes [@schein-2010]."

### Verified

- Definition: names a kind (a distinction) and both sides of it; not circular; not defined by results.
- Claims: 4 Schein (1990) rows, including Schein's fifteen years as a trainer; 2 Schein (2010) rows; both 1967 chart rows, with ratings given by participants; the Coghlan row; 2 Elmholdt rows; 2 Masselink rows.
- "Steering the process, but not adding new content" describes the exploratory, diagnostic, and action-alternative interventions, which together make up the process consultation mode. The entry's sentence is fair.
- The claim that relationships come before content is Masselink's own; Bouwen (2001: 363) is cited only for the second point, as the entry says.
- Summary: under 60 words; the 1967 use and Schein's point on expertise are supported.
- Sources: all six exist and are described accurately.
- Filler: none found.

### Notes (not failures)

- The Schein (1990) ledger excerpt on the National Training Laboratories gives only the name. Use "for fifteen years I served as a trainer" as well.
- The Elmholdt case involved several consultants at a Danish university hospital. "the consultant also altered content" would be better as "the consultants also altered content".
- schein-1990 gives a single page, "57"; add the last page if it can be confirmed.
- mcelvaney-1967: Charles T. McElvaney is named as project director, with no separate byline.

### Opened

- https://sloanreview.mit.edu/article/a-general-philosophy-of-helping-process-consultation/
- https://www.td.org/content/td-magazine/edgar-schein
- https://files.eric.ed.gov/fulltext/ED017073.pdf
- https://sk.sagepub.com/ency/edvol/embed/encyclopedia-of-management-theory/chpt/process-consultation
- https://journals.aau.dk/index.php/ak/article/download/2694/2124/9146
- https://uhra.herts.ac.uk/id/eprint/16732/1/15022549%20Masselink%20Robbert%20Final%20Version%20of%20DMan%20Submission.pdf
- https://dspace.mit.edu/bitstream/1721.1/2583/1/SWP-3833-33296503.pdf
- https://api.openalex.org/works?search= (Elmholdt record and abstract)
