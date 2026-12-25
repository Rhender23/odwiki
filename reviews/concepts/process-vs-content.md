---
id: concept:process-vs-content
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 7a7ce54d5df34cad
research_hash: a4c58c46f743882c
checks: { definition: pending, claims: pending, summary: pending, sources: pending, coverage: fail, filler: pass }
claims_checked: 0
claims_failed: 0
---

## Findings

**INCOMPLETE REVIEW, but the coverage failure below is confirmed from the ledger.** WebFetch returned "budget exhausted" (shared limit), again after a 10-minute wait, and told agents to stop retrying. The sources listed as NOT OPENED were therefore not checked. That is a limit of this review, not evidence of an error in the entry.

Checked 0 of 13 ledger rows.

### Failures

1. **Coverage.** "Content is the subject matter of the work." It has no citation and no ledger row. Cut it, or add a ledger row from an opened source that defines content.
2. **Coverage.** "Process covers the human and group processes through which the work gets done [@schein-2010]." The ledger supports only "the human and group processes rather than the content". Replace with: "Process covers human and group processes [@schein-2010]."
3. **Coverage.** The opening definition cites schein-2010 and mcelvaney-1967, but no ledger row shows either source saying what content or process means. Add a row whose excerpt defines the pair, from one of these sources if it does so or from another opened source.

### Not checked (13 rows)

NOT OPENED: schein-1990 (4), schein-2010 (2), mcelvaney-1967 (2), coghlan-2013 (1), elmholdt-2017 (2), masselink-2018 (2).

When these are opened, check two points:
- whether "steering the process, but not adding new content" describes process consultation as a whole or one kind of question; and
- whether the Masselink argument is the thesis author's own or taken from Bouwen.

### Verified so far

- Filler: none found.
- Summary: under 60 words; its facts are not confirmed.
- Sources: OpenAlex confirms the Elmholdt article exists (2017, both authors, pp. 102-120). Its abstract describes "a mode of altering the content of the consultancy process to make it work with the client", in one hospital assignment. This agrees with the entry, but the ledger excerpts were not compared, so no row is counted.

### Opened

- https://api.openalex.org/works?search= (Elmholdt record and abstract only)
