---
id: concept:od-competencies
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 9b7d49ee973f54c1
research_hash: 26fa1ac357c4ea60
checks: { definition: pass, claims: pass, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 39
claims_failed: 0
---

## Findings

**Verdict: fail**, on one unsupported summary sentence and two unsupported first names.

### Failures

1. Summary and coverage. "The lists are used to plan training." No source read says this, and the body does not say it. Warrick and Donovan say only that people developing OD curricula face the question of what practitioners need to know, and that "Hopefully, this study will provide useful information" in answering it. Replace with: "Some were meant to help people plan training." Add to the body, after the sentence on human skills: "They hoped the survey would help people deciding what OD training programs should cover [@warrick-donovan-1979]." Add a ledger row with the excerpt "this study will provide useful information in answering the question".
2. Coverage. "David McClelland, Richard Boyatzis, and others": Ahn and McLean give "McClelland (1973), Boyatzis (1982)" in the text and "McClelland, D. C." and "Boyatzis, R." in the references. The first names have no support in the ledger. Replace with "D. C. McClelland, R. Boyatzis, and others" and add the reference entries to the ledger, or open a source that states the first names.

### Checks

- Definition: passes the five tests. It names attributes of a person, limits them to OD practice, and claims no effect. The general meaning of "competency" and its spread in business are covered.
- Claims: 39 of 39 rows checked, 0 failed. Varney, Warrick and Donovan, Carey and Varney, and Ahn and McLean were read directly. The page image of Varney p. 31 confirms that "there exists no detailed empirically based analysis" is Varney's own statement, not part of the Huse quotation. The three abstracts were read in full. The O'Reilly preview was read through WebFetch.
- Summary: 55 words. Fails on the sentence above.
- Sources: all eight exist and are described correctly.
- Filler: no phrase from `src/lib/quality.js`.

### Notes (not failures)

- "Much of this work records what people believe matters." has no citation of its own. Carey and Varney asked members "to state their perception", so [@carey-varney-1983] could be added.
- "a competency approach spread in business": the source says it "has been used in business and industry". "was taken up" is closer.
- The Rothwell volume is the third edition; the source record could say so.

### Opened

- https://assets.td.org/m/1dd07f0ea2e2a427/original/SURVEYING-ORGANIZATION-DEVELOPMENT-SKILLS.pdf
- https://assets.td.org/m/7dab700e95b19f5/original/DEVELOPING-OD-COMPETENCIES.pdf
- https://assets.td.org/m/14a10f4c440bb55f/original/Which-Skills-Spell-Success-in-OD.pdf
- https://api.openalex.org/works/doi:10.1300/j075v11n01_06 (abstract)
- https://api.openalex.org/works/doi:10.1177/1059601193183004 (abstract)
- https://api.openalex.org/works/doi:10.1177/00218863251375093 (abstract)
- https://www.oreilly.com/library/view/practicing-organization-development/9780470523926/h2_sull_9780470523926_oeb_c05_r1.html
- https://files.eric.ed.gov/fulltext/EJ835219.pdf
