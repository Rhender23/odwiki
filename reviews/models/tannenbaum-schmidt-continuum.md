---
id: model:tannenbaum-schmidt-continuum
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: e8098bda237f783f
research_hash: 9af8422e893eb520
checks: { definition: pass, claims: pass, summary: fail, sources: pass, coverage: pass, filler: pass }
claims_checked: 32
claims_failed: 0
---

## Findings

Round 1. **Fails** on one summary sentence. All 32 ledger rows are supported.

### Must fix

1. **Summary (unsupported frequency).** "It helps managers choose an approach and is often compared with situational leadership."
   - What is wrong: no source or ledger row says the comparison is made often. Two sources relate the models: Wen calls situational leadership an extension of the continuum, and Mazzarella and Smith contrast the two.
   - Replace with: "It helps managers choose an approach, and one account describes situational leadership as an extension of it."

### Checks

- **Claims: pass.** Corder, Mitchell, Mazzarella and Smith, Wen, and the Vroom and Jago abstract were read as source text. The Harvard Business Review page, the Russ summary, and the memorial were checked through WebFetch.
- **Coverage: pass.** Every factual sentence in the body traces to a row. The originator and the 1958 date are supported.
- **Definition: pass.** Names the kind (a model), what it applies to (how a manager and subordinates reach decisions), and its feature (one line between two ends). Not circular and not defined by effects.
- **Summary: fail.** See item 1. Length is fine.
- **Sources: pass.** All eight exist. ERIC's catalog page dates Corder 1985; the "65" on the scanned cover sheet is an error, since the paper cites works from the 1980s.
- **Filler: pass.**

### Notes (not failures)

- "Research did not support the model": Mitchell writes "While not supported by research studies", which could mean that studies were lacking. "The model was not supported by research studies" stays closer.
- "Both authors were affiliated with the Graduate School of Management": this comes from the author note on the 1973 reprint page. Adding "in 1973" would be more exact.
- "Contingency theories fit the evidence on leadership best": the abstract compares them with two other historically important kinds of theory.
- Several ledger rows say "Mazzarella and Stuart". The second author is Stuart C. Smith; the entry has it right.

### Opened

- https://files.eric.ed.gov/fulltext/ED315800.pdf
- https://eric.ed.gov/?id=ED315800
- https://files.eric.ed.gov/fulltext/ED304150.pdf
- https://files.eric.ed.gov/fulltext/ED309506.pdf
- https://files.eric.ed.gov/fulltext/ED438858.pdf
- https://api.openalex.org/works/doi:10.1037/0003-066x.62.1.17
- https://hbr.org/1973/05/how-to-choose-a-leadership-pattern (WebFetch)
- https://sk.sagepub.com/ency/edvol/embed/encyclopedia-of-management-theory/chpt/leadership-continuum-theory (WebFetch)
- https://senate.universityofcalifornia.edu/_files/inmemoriam/html/RobertTannenbaum.htm (WebFetch)
