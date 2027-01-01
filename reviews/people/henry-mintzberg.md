---
id: person:henry-mintzberg
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: 03c96124fbcfe3f0
research_hash: f6d970e7f26765e4
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 47
claims_failed: 1
---

## Findings

**Verdict: fail.** One misattributed statement and one missing ledger row.

### Failures

1. **Claims: not said in the interview.** Entry: "In the same interview, Mintzberg held that leaders cannot be created in a classroom [@mahajan-2019]." The line "Leaders can't be created in a classroom, he famously said." is in the article's introduction, written by the magazine. It reports an earlier remark. A second, narrower reading found no mention of classrooms in Mintzberg's answers. Replace with: "The article's introduction reports an earlier remark by Mintzberg that leaders cannot be created in a classroom [@mahajan-2019]." Or cut it. Correct the ledger row, whose location is "introduction", not "interview".
2. **Coverage: role details have no ledger row.** The bullets "figurehead, liaison, and leader", "the manager as the nerve center of the organization's information system", and "roles in allocating resources, making improvements, and handling disturbances" go beyond the ledger, which records only ten roles in three groupings. The abstract supports them, so the entry text can stay. Add a row with this excerpt from `mintzberg-1971`: "The interpersonal roles describe the manager as figurehead, external liaison, and leader; the information processing roles describe the manager as the nerve center of his organisation's information system".

### Checks

- Definition: pass. It names the person, the field, and the three research areas, each supported.
- Claims: 47 of 47 rows checked, 1 failed. Wikipedia and the eight journal abstracts were read as real text. The CV, McGill page, and interview were checked through WebFetch's short quotations.
- Summary: pass. 46 words. Birth year, McGill, engineering, MIT, emergent strategy, and the diagnostic use are supported.
- Sources: pass. Journal volumes, issues, and pages match OpenAlex.
- Coverage: fail, item 2 only. The birth date, degrees, and posts all trace to rows.
- Filler: pass.

### Notes (not failures)

- The interview's introduction dates *Managers Not MBAs* to 2005; Wikipedia gives 2004. The entry follows Wikipedia.
- The birth date rests on Wikipedia alone, as the research file says.

### Opened

- https://mintzberg.org/sites/default/files/page/henry_mintzberg_cv_april_2024_0.pdf
- https://www.mcgill.ca/desautels/node/65111
- https://www.rolandberger.com/en/insights/publications/thinkact-magazine/henry-mintzberg-on-the-scourge-of-disconnected-leadership
- https://en.wikipedia.org/wiki/Henry_Mintzberg
- OpenAlex records for 10.1287/mnsc.18.2.b97, 10.1287/mnsc.29.8.975, 10.1287/mnsc.26.3.322, 10.1002/smj.4250060306, 10.1002/smj.4250110302, 10.1002/smj.4250120605, 10.2307/256810, 10.1177/2158244015611185
