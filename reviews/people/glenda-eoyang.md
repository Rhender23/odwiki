---
id: person:glenda-eoyang
round: 3
verdict: pass
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: 82372319ce3ce6fa
research_hash: 6fd1cff24cc138ed
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 35
claims_failed: 0
---

## Findings

Round 3. The only changes since the round 2 pass are the removal of `eoyang-1996` from the entry's `sources` and from the research file (one `sources_read` row, one claim row), and `status`, which is now published. Confirmed by comparing both files with the versions that passed.

- Claims: pass. All 35 remaining rows are unchanged from round 2 and carry forward from rounds 1 and 2. No source was reopened this round. The removed row was the only one that used `eoyang-1996`.
- Definition: pass. Unchanged. The opening says who the subject is and what human systems dynamics applies to.
- Summary: pass. Unchanged since round 1, under 60 words.
- Sources: pass. All 10 remaining sources are cited in the text and have `sources_read` and ledger rows. No reference to `eoyang-1996` is left in the entry or research file.
- Coverage: pass. No sentence or frontmatter fact depended on the removed source. It supported only the Chaos Limited affiliation, which the entry does not mention. The 1986 company passage rests on `hsdi-story`; `roles` and `affiliations` rest on `soif-speaker` and `hsdi-story`.
- Filler: pass. Text unchanged.

**Notes (not failures)**

- The research file's "Career and affiliations" prose still gives "Chaos Limited as affiliation in 1996", which no listed source now supports. It is not in the entry.
- `hsdi-dissertation` still has `year: 2001`, which is the degree year, not a date the page gives for itself.

**Opened:** nothing this round; earlier checks carried forward.
