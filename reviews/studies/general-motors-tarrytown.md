---
id: study:general-motors-tarrytown
round: 4
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 98d192ebebe2871e
research_hash: cd0b8fe4ae6f0c49
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 35
claims_failed: 1
---

## Findings

Round 4. The round 3 failure is fixed. Two gaps in the ledger remain, which rounds 2 and 3 missed. **The entry's text is accurate and needs no change; only two ledger rows do.**

### Failures

1. **Claims (ledger row on local control).** The row "Bluestone wrote that the national committee left local projects to local management and the local union" gives the excerpt "joint experiments and projects in this field with a view to enhancing worker participation". That excerpt says nothing about who runs a local project. The claim is true. Bluestone (p. 8) says so in another sentence. Change the row to:
   - location: "p. 8", excerpt: "the Committee leaves the actual initiation and implementation of the project to the local management and the local union"
2. **Coverage.** "A study of 18 plants in one GM division from 1970 to 1979 found strong links between industrial relations and economic performance [@katz-kochan-gobeille-1983]." No ledger row carries this finding; the row for this source covers only the limited support for QWL. The abstract does support it. Add this row:
   - claim: "The study found strong associations between industrial relations and economic performance measures.", source: katz-kochan-gobeille-1983, location: "abstract", excerpt: "The empirical results show strong associations between industrial relations and economic performance measures", read: abstract

### Checks

- **Claims: fail.** 35 of 35 rows, 1 failed (item 1). The changed row was checked in the NRC report, p. 117: two production supervisors asked, "Why not ask the workers themselves to get involved in the move?" The reworded sentence matches it. "They made hundreds of suggestions and we adopted many of them" was seen there too, citing Guest (1979), p. 78. Katz, Kochan, and Gobeille's abstract was read again. All other rows are unchanged and carry forward from rounds 2 and 3; their sources were not reopened.
- **Coverage: fail.** See item 2. Every other factual sentence has a ledger row.
- **Definition: pass.** Says what the program was, where, and when.
- **Summary: pass.** Unchanged since round 3, under 60 words, supported.
- **Sources: pass.** Unchanged; all nine exist and match their descriptions.
- **Filler: pass.** None found.

### Notes (not failures)

Some excerpts are cut before the last part of their claim. Earlier rounds confirmed the claims in the sources. Longer excerpts would help: Pauley on the third party who helped with training; Kochan, Katz, and Mower on grievance rates and worker attitudes; GM Authority on the 2,100 workers. The excerpt removed in item 1 would suit the row on setting up the National Committee.

### Opened this round

- https://www.nap.edu/read/291/chapter/9 (WebFetch)
- https://webapps.ilo.org/public/libdoc/ilo/P/09602/09602(1977-115-1)1-10.pdf (WebFetch)
- OpenAlex abstract for 10.1177/001979398303700101
