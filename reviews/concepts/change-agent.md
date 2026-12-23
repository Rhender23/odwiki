---
id: concept:change-agent
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 83bbac34ad629993
research_hash: 06597f31019b7cc3
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 27
claims_failed: 3
---

## Findings

**Verdict: fail, 3 problems.** All 27 ledger rows were checked against their sources. Three rows fail as used in the entry.

### Problems to fix

1. **Claim is broader than the source (claims, ledger row 15).** Entry: "Raymond Caldwell traces the idea to the work of [[person:kurt-lewin|Kurt Lewin]] [@caldwell-2003]." Caldwell's statement on p. 132, in the section on the change agent as an OD consultant, is about one form of the idea: the change agent as an internal or external consultant. Replace with: "Raymond Caldwell traces one version of the idea, the change agent as an inside or outside consultant, to the work of [[person:kurt-lewin|Kurt Lewin]] [@caldwell-2003]." Change the claim in row 15 to: "Caldwell traced the idea of the change agent as an internal or external consultant to Lewin." The excerpt can stay.
2. **Source misstated and second-hand report not attributed (claims, ledger row 24).** Entry: "Research on what makes an agent effective was limited [@spencer-cullen-1978]." The review quotes Beer (1976) as saying "no research is available about the qualities of an effective consultant". That is none, not limited, and it is about consultants. Replace that sentence and the next with: "A 1978 literature review by Lyle Spencer and Bernard Cullen quoted Beer's 1976 statement that no research was available on the qualities of an effective consultant [@spencer-cullen-1978]. It also reported a 1976 study by Franklin that found no link between consulting experience and successful change [@spencer-cullen-1978]." The last sentence of the entry can stay.
3. **Second-hand report not attributed (coverage, ledger row 12).** Entry: "Where the approach relies on reeducating norms, agent and client learn from each other [@mcclelland-1968]." McClelland takes the three families of strategy, including this one, from Chin (1967). Replace with: "In the normative-reeducative approach, which McClelland takes from Robert Chin, agent and client learn from each other [@mcclelland-1968]." Ledger row to add: claim "McClelland credits the three categories of strategy to Chin", source mcclelland-1968, location "strategies section, reference 54", excerpt "Basic Strategies and Procedures in Effecting Change".

### Checks

- Definition: passes the five tests. It names a person or team, the work they do, and what it applies to at four levels. The term's adoption in 1947 is given, and its first user is recorded as a gap.
- Claims: the other 24 rows were found and support the text. The 1947 adoption is in the p. 10 footnote, which is about "change agent".
- Summary: 44 words; every statement is supported by Lippitt and colleagues or Caldwell.
- Sources: all four exist, and authors, titles, years, and publishers match.
- Coverage: fails on problems 2 and 3. The Rogers definition is correctly credited through McClelland.
- Filler: no stock phrases and no back-office talk.

### Notes (not failures)

- The first sentence has no citation. It can cite [@lippitt-watson-westley-1958] for the four levels (row 3) and [@caldwell-2003] for the person or team.
- The p. 10 footnote also says why the term was adopted: to make discussion easier among mixed groups of professional helpers. This is worth adding to Origins.
- "The role is rarely measured for effectiveness" is about the OD consultant's role. Suggested: "Caldwell added that this OD role is rarely measured for effectiveness."
- McClelland's paper is HumRRO Professional Paper 32-68, dated October 1968. The Rogers work it cites is from 1962.

### Sources opened

- https://archive.org/stream/in.ernet.dli.2015.132936/2015.132936.The-Dynamics-Of-Planned-Change_djvu.txt : pp. 5 to 16; all nine phrases used here found.
- https://eclass.aueb.gr/modules/document/file.php/ME180/Change%20Agents/caldwell%2CBJM.pdf : pp. 131, 132, 133, 139, and 140; all rows found, with the limits given above.
- https://apps.dtic.mil/sti/pdfs/AD0677980.pdf : all three passages found; Rogers and Chin are the works cited there.
- https://apps.dtic.mil/sti/pdfs/ADA064486.pdf : pp. 35, 39, and 40; all four passages found; Beer (1976) and Franklin (1976) are the works cited there.
