---
id: method:search-conference
round: 1
verdict: pass
reviewed: 2026-12-11
reviewer_model: claude-sonnet-5-5
entry_hash: 23cfed991146e1e3
research_hash: a7d956b8ab63220a
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 37
claims_failed: 0
---

## Findings

**PASS.**

- **First year (focus check):** The entry states both years and attributes each. Merrelyn Emery 1994 p. 2 says "since its invention in 1959" and "immature form in 1959 (Emery and Trist, 1960)". Emery 2016 p. 10 says "The first Search Conference (SC) in 1959". Oels 2002 says the model was "first used in 1960" and does not mention 1959. `introduced` is left empty and a gap with `field: introduced` records the disagreement. The summary says "1959 or 1960". The Barford report in Emery's reference list is "Report on the Barford Conference for Bristol/Siddeley, Aero-engine Corporation, July 10-16", so the report date and the conference may differ; the entry does not claim to resolve it. Note only: the 1960 report is cited as the 1994 paper's reference, which the 1994 reference list confirms.
- **claims (pass):** Checked 37 of 38 rows against Emery 1994 (about 35 people, 24-28 hours, DP1/DP2, Disagreed list, scaffolding, reference system, linear time, "exploitation of its good name", indeterminate tasks, two-step process, one third of time), Emery 2016 (Asch, design principles not discovered, about four hundred searches, participative democracy, two-stage model), Oels (1960, Table 2, influence on Future Search, Weisbord 1982/1987, criticism by Emery and Purser, at least half on action planning), Bartunek et al. (p. 5 Bunker and Alban, Table 1 p. 6, abstract, p. 27) and Levin's summary. Page numbers differ by one in two rows (about 35 people p. 23; scaffolding p. 22); the text is there. The one row I did not independently confirm is the L22 definition ("extended social field of directive correlations"), which sits beside text I did see.
- **coverage (pass):** Every sentence maps to a ledger row. `originators` is in `fact_sources` (oels-2002). The entry's first sentence cites Levin alongside Emery; Levin's summary supports the problem area, vision, strategies and plans, while "about two days" rests on Emery only. Note, not a failure.
- **definition (pass):** Not circular; describes tasks, not outcomes; says what it is (participative planning method, one community, environment then history then desirable future then action plans); excludes Future Search through the members-only rule and the environment-first sequence. Open systems origin is covered.
- **summary (pass):** 59 words; defines, gives the origin with both years, links to Future Search.
- **sources (pass):** All five exist and `consulted` matches. Levin is an excerpt (summary only), and the entry uses only what that summary says.
- **filler (pass):** No padding. The Critiques section is attributed and hedged.
