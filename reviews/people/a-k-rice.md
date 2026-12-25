---
id: person:a-k-rice
round: 2
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: d5c58047e733bc85
research_hash: 2e69584d05c0bf47
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 37
claims_failed: 1
---

## Findings

All 37 ledger rows count as checked; 1 failed. The changed rows, the 5 miller-1975 rows, and the 3 neumann-sama-2020 rows left unopened in round 1 were read this round. The rest are unchanged and were confirmed in round 1. All four round 1 failures are fixed. **One ledger excerpt remains to be fixed; no change to the entry is needed.**

### Failure

1. **Claims (ledger row on the full name).** The row "Rice's full name was Albert Kenneth Rice, and he was also called Ken Rice" gives this excerpt: 'Albert Kenneth Rice, also called "Ken Rice"'. Those words are not on the Tavistock Institute page. Three readings found no "also called"; a listing of every "Rice" on the page shows the two names in separate sentences. The claim is true, but the excerpt is not a quotation. Replace the one row with these two:
   - claim: "Rice's full name was Albert Kenneth Rice.", excerpt: "acknowledges and demonstrates Albert Kenneth Rice as both a shaper of the organisation"
   - claim: "Neumann and Sama also call Rice Ken Rice.", excerpt: "trace Ken Rice's legacy embedded and captured in articles"

### Checks

- **Definition: pass.** Names the person, the institution, and the years, all supported. "Researcher and consultant" is gone.
- **Claims: fail.** See item 1. The other rows match:
  - iima-rice: the institute was "set up by Margaret Rioch, Eric Miller and other colleagues", in Rice's memory. Rice joined the Tavistock in 1948 "and worked there until he passed away in 1969".
  - rioch-1975: "The first has to do with leadership and authority", "More recently the conferences have been described as being about authority", and "a shift in emphasis away from the small group to the institution as a whole", all placed in the years of Rice's directorship.
  - miller-1975: the "at least one area" and "Considerable regression" wording matches the abstract.
  - neumann-sama-2020: "an essential co-creator of the fields of study and practice that underpin TIHR's influence" and "a forgotten giant" are on the page.
- **Summary: pass.** 37 words, all supported.
- **Sources: pass.** All nine exist. The Tavistock page is by Jean Neumann and Antonio Sama and dated November 11, 2020.
- **Coverage: pass.** Every sentence and frontmatter fact traces to a claim that the sources support.
- **Filler: pass.** The praise in Legacy is attributed.

Notes (not failures):

- `tags` still includes "consultant", which no ledger row supports. Consider dropping it.
- The Tavistock page announces a lunchtime talk. "Writing for the Tavistock Institute" would be more exact as "in a talk for the Tavistock Institute".

Opened this round: https://tavinstitute.org/whats-on/experiences-of-deepening-creative-practice-2-3 (three readings); https://csudh.edu/Assets/csudh-sites/group-relations/documents/preconference-reading/Selections%20from%20Rioch,%201975.pdf ; https://archives.iima.ac.in/faculty/A-K-Rice--Organizational-Behaviour-.html ; OpenAlex abstract for 10.1177/001872677502800403. The three web pages were read through WebFetch, which returns short quotations.
