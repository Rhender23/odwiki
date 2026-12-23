---
id: concept:od-and-power
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: cccd5483046bbf21
research_hash: 247b5802b649450a
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 18
claims_failed: 1
---

## Findings

**Verdict: fail, 3 problems.** All 18 ledger rows were checked against their sources. One row overstates its support as used in the entry.

### Problems to fix

1. **Second-hand report not attributed (claims, coverage).** Entry: "Robert Chin and [[person:kenneth-benne|Kenneth Benne]] described a power-coercive family of change strategies [@nickols-2016]." The cited page is Fred Nickols's own summary of Chin and Benne, not their text. The next two sentences are Nickols's wording too. Replace the paragraph with: "Fred Nickols summarizes three change strategies from Robert Chin and [[person:kenneth-benne|Kenneth Benne]], one of them power-coercive [@nickols-2016]. In Nickols's summary, it assumes people generally do what they are told or can be made to do [@nickols-2016]. Its basic aim is to narrow people's options [@nickols-2016]." Ledger row to add: claim "Nickols summarizes the power-coercive strategy from Chin and Benne", source nickols-2016, location "footnote", excerpt "Robert Chin and Kenneth D. Benne".
2. **Work described wrongly (sources).** Entry: "A 2022 study of ways of talking about change describes a "unitary" view of organizations." The article is a literature review (its Methods statement says it "was based on an extensive literature review"). Ledger row to add: claim "The article is a literature review", source maes-2022, location "abstract, Methods", excerpt "was based on an extensive literature review".
3. **Claim goes past the source (claims, ledger row 14).** Same sentence, with "In that view, the role of power and politics is largely ignored." The article never speaks of a unitary view of organizations. Its phrase is "the unitary view of the normative discourse", one of four discourses on change. Replace both sentences with: "A 2022 literature review by Guido Maes and Geert Van Hootegem compares four discourses on organizational change. In the unitary view of one of them, the normative discourse, the role of power and politics is largely ignored [@maes-2022]." Ledger row to add: claim "The article compares normative, interpretive, critical, and dialogic discourses", source maes-2022, location "discourse sections".

### Checks

- Definition: passes the five tests. It names a subject area, its level (organizations), and its content, and power is defined separately. No source gives a word history, and the research file says so.
- Claims: the McKendall, Bradshaw-Camball, Sreekumar, and Bushe and Marshak rows were found and support the text. The Maes and Van Hootegem definition of power was found.
- Summary: 51 words, and each statement matches the McKendall and Sreekumar abstracts.
- Sources: titles, years, volumes, issues, and pages match what the pages opened show.
- Coverage: fails only on problems 1 to 3.
- Filler: no stock phrases and no back-office talk.

### Notes (not failures)

- The definition of power is in section 3 of Maes and Van Hootegem, not section 2 as the ledger says. The authors could be named beside the quotation.
- "Any inquiry process contains seeds of domination and control" is nearly the source's wording. Suggested: "also report the view of critical theorists that every form of inquiry can carry some domination and control". Bushe and Marshak cite Fineman (2006) for it.
- McKendall's name appears as "Marie A. McKendall" in OpenAlex and "Marie McKendall" at Springer. Either is fine.
- The Bradshaw-Camball abstract also advises OD consultants to recognize such dynamics and choose whether to accept them, push for change, or leave. This would be a useful addition.

### Sources opened

- https://link.springer.com/doi/10.1007/BF00871929 : abstract, all five phrases found, with "because" linking the reasons to compliance. Issue 2 and pages 93-104 confirmed at https://api.openalex.org/works/doi:10.1007/BF00871929
- https://api.openalex.org/works/doi:10.1177/0021886389251003 : abstract; Ontario hospital, administrators, and illusion of a fiscal crisis all found.
- https://api.openalex.org/works/doi:10.18848/1447-9524/cgp/v08i07/50633 : abstract; all three phrases found.
- https://www.mdpi.com/2076-3387/12/2/64/html : first 100,000 of 120,000 characters, read twice; power definition in section 3, "unitary view of the normative discourse" in section 5.
- https://top.memberclicks.net/assets/TN_Resource_Library/revisioning%20organizational%20development.pdf : p. 357, both phrases found, the second in the dialogic OD column of Table 1.
- https://nickols.us/four_strategies.pdf : power-coercive section; both phrases found; Chin and Benne named as the origin.
