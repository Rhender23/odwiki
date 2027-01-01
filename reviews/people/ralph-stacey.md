---
id: person:ralph-stacey
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: 40810a969b3cabe8
research_hash: 403819f9455ef01e
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 47
claims_failed: 0
---

## Findings

**Verdict: fail.** Every ledger row holds. Two sentences have no ledger row, and one of them needs rewording.

### Failures

1. **Coverage.** Entry: "Experience with forecasting and corporate planning lay behind it [@wikipedia-stacey]." No ledger row links this background to the guiding question. Wikipedia says: "Having been educated in econometrics and having spent years in the corporate planning functions of commercial enterprises his driving questions had to do with why leaders, policymakers and managers in all organisations are so bad at forecasting". Replace with: "Training in econometrics and years in corporate planning lay behind it [@wikipedia-stacey]." Add a row with that excerpt.
2. **Coverage.** Entry: "From 2000 Stacey's thinking shifted away from systems [@wikipedia-stacey]." No ledger row gives the shift or its date. The source supports the sentence, so the text can stay. Add a row with the excerpt "a radical shift in his way of thinking from a systemic approach prior to 2000 to a responsive processes approach in 2000 and thereafter".

### Checks

- Definition: pass. It names the person, the role, and the theory.
- Claims: 47 of 47 rows checked, 0 failed. Wikipedia, Suchman, and the three abstracts were read as real text. The two Mowles posts and the Rance memorial were checked through WebFetch's short quotations.
- Birth date conflict: handled correctly. Mowles's two posts and the Group Analytic Society memorial give 10/9/1942. Mowles adds that Stacey died "a few days short of his 79th birthday", which fits 1942. Wikipedia gives October 1948 in its text and infobox, but its short description says 1942 to 2021. The entry follows the colleagues and states the conflict.
- Summary: pass. 48 words, all supported.
- Sources: pass. Records match.
- Coverage: fail, items 1 and 2.
- Filler: pass.

### Notes (not failures)

- The "79th birthday" line in `mowles-2021-remember` is stronger evidence for 1942 than the heading alone. It could be added to the ledger and cited, since that source is now listed but not cited in the entry.
- Birthplace rests on Wikipedia alone, as the research file says.
- Mowles credits Stacey alone with founding the Centre in 1995; Wikipedia credits all three. The entry follows Wikipedia.

### Opened

- https://complexityandmanagement.com/2021/09/10/ralph-stacey-10-9-1942-4-9-2021/
- https://complexityandmanagement.com/2021/12/03/remembering-ralph-stacey/
- https://groupanalyticsociety.co.uk/contexts/issue-94/obituary/remembering-ralph-stacey/
- https://en.wikipedia.org/wiki/Ralph_D._Stacey
- https://pmc.ncbi.nlm.nih.gov/articles/PMC1484839/
- OpenAlex records for 10.1002/smj.4250160606, 10.1108/09696470310497159, 10.1057/jors.2009.175
