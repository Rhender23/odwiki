---
id: method:large-group-interventions
round: 2
verdict: fail
reviewed: 2026-12-07
reviewer_model: claude-sonnet-5-5
entry_hash: 11fae2d6f9bef272
research_hash: ba60706c449b942b
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 45
claims_failed: 1
---

## Findings

- Claims FAIL (1 row). Sentence: "The events are usually facilitated and last two to three days [@bartunek-2011]" (opening paragraph), repeated in "Format. Events are facilitated and short, about two to three days." Bartunek, Balogun and Do, p. 11, says only that "Many Large Group Interventions are designed in ways that assume 'short bursts' of major change" described as two-to-three-day events. That is a statement about many interventions, made when discussing punctuated-equilibrium assumptions, not that events are usually or generally two to three days. The ledger row ("They work through short bursts ... of two to three days") also says more than the source. Fix: write "Many are designed as short, facilitated events of two to three days," in both places. The summary's "often for two or three days" is acceptable.
- Everything else verified. Opened Bartunek et al. (core.ac.uk), the Bunker and Alban (2006) sample, Bunker (2013) in SAGE, Merrelyn Emery (1994), and McDonald et al. (2009, section 3.5). Confirmed: Bunker and Alban (1997) definition via Bartunek p. 2; "more than 60 types" p. 5; Lewin "considered a founder of OD" p. 3; open-systems strand (Emery and Trist; Katz and Kahn), Weisbord 1987, and the fourth strand pp. 4-5; the three categories and Table 1 examples; Future Search 60-80 (p. 19); Whole-Scale thousands (p. 26); "often succeed," failure with partial stakeholders, "under theorized," rote use (p. 27); episodic assumptions (p. 29). From Bunker and Alban 2006: "in one place" p. 4; 40 years; lack of methods; three periods with 1980s-1993 and 1993-1997; 1997 book title; twelve methods in 1997; March 2005 JABS special issue (they proposed and agreed to edit it); coal mining p. 5; Lippitt "up to three thousand" p. 6; NTL small groups p. 6. From Bunker 2013: methods for participative change, representatives of the whole system, common ground, organizations and communities, support and sustain the change. McDonald et al.: search conference 1959 Tavistock, visions, three-day schedule, outcomes not evaluated. M. Emery: 1959, "translation of the Open System into a design," linear time, "any large group participative method is a SC," 35 people, "exploitation of its good name." 45 rows checked, 1 failed.
- Coverage pass: all other sentences trace to ledger rows. Note: `level: [whole-system]` is set but `fact_sources` is empty; it is supported by Bunker and Alban (whole system) but should be listed.
- Definition pass: not circular, says it is a family of OD methods and what they do, covers the 1997 to 2013 definitions, and records the name history (1997 "Large Group Interventions," 2006 "large group methods," Bartunek "whole systems") and that no first use was found.
- Summary pass: about 55 words, plain language.
- Sources pass: all five exist; `consulted` matches the research file. Bunker (2013) has no URL, but DOI and pages are given and the SAGE page was opened.
- Filler pass: none found.
