---
id: method:after-action-review
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: "claude-opus-5-6"
entry_hash: 22bc6f85d0a379b3
research_hash: 0a288132dbf241a7
checks: { definition: pass, claims: pass, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 47
claims_failed: 0
---

## Findings

**Failure**

1. **Sources.** `hsr-1979` has the wrong title. The entry copies the archive.org catalog title, "Research and Training Needs". The report's own cover and first page read "The Role of the After Action Review Leader in REALTRAIN: Research on Training Needs". Replace the title with that wording. The catalog record also names a person, "Bosely, John J.", with Human Sciences Research as the performing organization. Set `authors: [John J. Bosely]` and keep Human Sciences Research as the preparing organization, or leave the corporate author and note the name.

**Passed**

- Claims: all 47 rows checked. Every excerpt was matched verbatim against the real page text, and the passages behind the main history, method, survey, and meta-analysis statements were read in context. None failed.
- Coverage: every factual sentence traces to a ledger row. The 1993 guide is correctly presented as quoted in a later history.
- Definition: names a structured discussion, who takes part, when, and its comparison of intended and actual results; not circular and not defined by effects.
- Summary: under 60 words; defines, gives origin and date, and names the debrief overlap; supported by Morrison and Meliza and by Keiser and Arthur.
- Filler: none found.

**Notes (not failures)**

- "49% had seen one make a clear difference": the source says "seen or participated in".
- Wikipedia says short informal reviews are run by "a team leader or assistant".

**Opened:** archive.org full texts DTIC_ADA368651 and DTIC_ADA066717, and the archive.org metadata record for the second ; https://pmc.ncbi.nlm.nih.gov/articles/PMC3407393/ ; https://en.wikipedia.org/wiki/After-action_review ; OpenAlex records for 10.1177/0018720812448394, 10.1037/apl0000821, 10.1177/0018726715609972
