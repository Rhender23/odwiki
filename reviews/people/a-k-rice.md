---
id: person:a-k-rice
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 061dc6dc73af504e
research_hash: 51a104ee7e8a9b04
checks: { definition: pending, claims: fail, summary: pending, sources: pending, coverage: fail, filler: pass }
claims_checked: 31
claims_failed: 6
---

## Findings

**INCOMPLETE REVIEW, with confirmed failures.** The Tavistock Institute page (neumann-sama-2020) could not be opened: WebFetch reported its shared budget exhausted on two spaced attempts, and the host is not readable directly. Its 3 rows count as failed under the brief. That is a limit of this review, not evidence of an error.

Checked 31 of 34 rows; 3 of those failed. claims_failed: 6 is those 3 plus the 3 unopened rows.

### Failures

1. **Claims.** "Rioch set up the A. K. Rice Institute in the United States [@iima-rice]." The page says it was set up by Margaret Rioch, Eric Miller, and other colleagues, in memory of Rice. Replace with: "Margaret Rioch, Eric Miller, and other colleagues set up the A. K. Rice Institute in the United States in Rice's memory [@iima-rice]." Correct the ledger row and the "Teachers, collaborators, and students" section too.
2. **Claims.** "It gave more weight to leadership and authority, and it moved attention from the small group to the institution as a whole [@rioch-1975]." The second half matches. On the first, the fetch tool reported that the focus moved from leadership toward authority, with leadership still a central concept. This is the tool's paraphrase; a narrower second request was refused. Replace with: "The focus moved from leadership toward authority, though leadership remained a central concept. Attention also moved from the small group to the institution as a whole [@rioch-1975]." Put Rioch's exact words in the ledger.
3. **Claims.** "Miller concluded that Rice's assumptions were substantially confirmed [@miller-1975]." The abstract is narrower: it "suggests that the effective persistence of the 'group system' in at least one area implies that the assumptions in Rice's original experiment were substantially confirmed." The ledger excerpt is a different sentence and does not support the claim. Replace with: "Miller suggested that the lasting group system in at least one area substantially confirmed Rice's assumptions [@miller-1975]." Use the quoted sentence as the excerpt.
4. **Coverage.** The role "Researcher and consultant, Tavistock Institute of Human Relations" has fact_sources roles: [iima-rice]. That page calls Rice neither a researcher nor a consultant; it says Rice joined the institute in 1948. No ledger row supports the wording, which also appears in the summary and opening sentence. Add a row from a source that says it (check neumann-sama-2020). Otherwise use "Staff member, Tavistock Institute of Human Relations" and "worked at the Tavistock Institute".

### Not checked (3 rows, all neumann-sama-2020)

Full name and "Ken Rice"; "an essential co-creator"; "a forgotten giant".

### Verified

- Claims: 10 iima-rice, 4 rice-1958-intro, 1 rice-1958-management, 1 rice-1958-tasks, 3 rice-1965-design, 4 rioch-1975, 3 miller-1975, and 2 banerjee-2026 rows match.
- Summary: 41 words; the only wording in question is "researcher and consultant".
- Sources: the eight opened sources exist and match their descriptions.
- Filler: none found; the "essential co-creator" praise is attributed.
- Gaps: the IIMA page gives no birth year or degree, so both gaps are right.

### Notes (not failures)

- The Miller paragraph omits that the original automatic loom site showed "considerable regression". Consider adding: "The original automatic loom site had regressed considerably [@miller-1975]."
- The IIMA page also gives sourced career detail not used: Colonial Service, Lewis's in Birmingham, G A Harvey & Co, and the Industrial Welfare Society from 1945 to 1948.

### Opened

- https://archives.iima.ac.in/faculty/A-K-Rice--Organizational-Behaviour-.html
- https://csudh.edu/Assets/csudh-sites/group-relations/documents/preconference-reading/Selections%20from%20Rioch,%201975.pdf
- OpenAlex abstracts for 10.4324/9781315013954-8, 10.4324/9781315013954-28, 10.4324/9781315013954-33, 10.4324/9780429476624-2, 10.1177/001872677502800403, and 10.1177/13505084261454759
