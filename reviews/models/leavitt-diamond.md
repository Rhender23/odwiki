---
id: model:leavitt-diamond
round: 2
verdict: pass
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 5936560109728a9b
research_hash: 82ee4bd97610a9fe
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 26
claims_failed: 0
---

## Findings

Round 2. **All three round 1 failures are fixed. No new ones found.**

### Checks

- **Claims: pass.** All 26 rows count as checked: 21 unchanged rows carry forward from round 1, and 5 changed rows were rechecked.
  - "Changing one component...": reopened. It is Lyytinen and Newman's own prose, not in quotation marks, citing Leavitt (1964, p. 55). The entry now says "citing Leavitt, write".
  - Technology: reopened. Table 1 puts the phrase in quotation marks with no citation in that cell. The entry now says "a quoted phrase" and no longer credits Leavitt.
  - Wigand: OpenAlex lists Dianne Lux Wigand as sole author. The ledger now agrees.
  - Two Kwiatkowski rows changed only in their `read` value, now `abstract`, which is what round 1 opened. Their text was not reopened.
- **Coverage: pass.** The unsupported "in Leavitt's words" is gone. Every factual sentence has a row.
- **Definition: pass.** Unchanged: names a model, its object (an organization), and its four variables. Not circular, and not defined by effects.
- **Summary: pass.** Unchanged: under 60 words, plain, supported.
- **Sources: pass.** All seven were confirmed in round 1. `consulted` for Kwiatkowski now matches the research file.
- **Filler: pass.** None found.

### Notes (not failures)

- "Builds on Leavitt" matches the title of Wigand's paper but is not that model's whole basis.
- The AIS library dates the Lyytinen and Newman paper 2008; the paper's reference line says 2006.

### Opened this round

- https://aisel.aisnet.org/cgi/viewcontent.cgi?article=1119&context=sprouts_all (WebFetch)
- OpenAlex record and abstract for Wigand 2007
