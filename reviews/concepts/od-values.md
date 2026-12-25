---
id: concept:od-values
round: 1
verdict: pending
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 919f65ee4f55862b
research_hash: 95b9eb595d4f5e1c
checks: { definition: pass, claims: pending, summary: pending, sources: pending, coverage: pass, filler: pass }
claims_checked: 5
claims_failed: 0
---

## Findings

**INCOMPLETE REVIEW: no verdict yet.** WebFetch returned "budget exhausted" (shared limit), again after a 10-minute wait, and told agents to stop retrying. The sources listed as NOT OPENED were therefore not checked. That is a limit of this review, not evidence of an error in the entry.

Checked 5 of 19 ledger rows; none failed. Do not rewrite the entry on the strength of this file. Finish the check first.

### Not checked (14 rows)

NOT OPENED: garrow-2009 (4), gutknecht-1984 (5), bowers-1970 (5).

### Look at first

- "Bowers cautioned that some change agents confuse being democratic and participative with being permissive and non-directive [@bowers-1970]." The ledger excerpt, "democratic, participative, and not given to status pretentiousness", says nothing about confusion, permissiveness, or being non-directive. Find the passage on p. 6 and replace the excerpt with one that shows the claim, or cut the sentence.

### Verified so far

- Definition: names a kind (beliefs), an object, and a level (the field). Not circular; not defined by results.
- Claims: all 3 rows from the 1992 abstract and both rows from the 1994 abstract match the text and the entry's wording.
- Summary: under 60 words. Its statements rest on Garrow and Gutknecht, not opened.
- Coverage: each factual sentence traces to a ledger row, apart from the note below.
- Sources: OpenAlex confirms authors, volume, issue, and pages for both Church articles.
- Filler: none found.

### Notes (not failures)

- "The survey records what practitioners perceived, not what their work achieved." has no citation. The abstract says it measured "respondents' perceptions", so add [@church-1994].

### Opened

- https://api.openalex.org/works/doi:10.1108/09534819210021438
- https://api.openalex.org/works/doi:10.1177/1059601194191002
