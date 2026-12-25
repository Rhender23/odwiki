---
id: person:eric-miller
round: 1
verdict: pass
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 20aefb927939e01f
research_hash: c77f6a8091c6d8b4
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 27
claims_failed: 0
---

## Findings

- **Definition: pass.** "Social scientist and organizational consultant at the Tavistock Institute" names the kind of person, the field, and the affiliation. It matches the Lawlor and Sher title and abstract.
- **Claims: pass.** All 27 ledger rows were checked against opened text. The Lawlor and Sher, Obholzer, Miller 1975, and three *Systems of Organization* excerpts appear in the abstracts (two of those chapter abstracts have run-together words, but the wording matches). The Whitwell excerpts were confirmed through WebFetch.
- **Summary: pass.** 48 words. Dates, fieldwork, the 1958 move, the work with Rice, and group relations are all supported.
- **Sources: pass.** All seven sources exist. Titles, authors, and pages match OpenAlex, and `consulted` matches the research file.
- **Coverage: pass.** Every sentence traces to a ledger row. `born`, `died`, `roles`, and `affiliations` are supported by the listed sources.
- **Filler: pass.** The praise in the Lawlor and Sher abstract ("exceptional", "landmark") was left out.

Notes (not failures):

- The Miller 1975 abstract says "an Indian textile mill" and cites Rice 1953 to 1963. It does not print "Ahmedabad". The identification is sound: the 1958 Rice book is titled *Productivity and Social Organization: The Ahmedabad Experiment* (seen in OpenAlex as the title of reviews of it).
- "Miller traced regression to..." could say what regressed: the abstract says "Regression in the two automatic loom-sheds". The abstract also says Rice's original assumptions were "substantially confirmed", which the entry omits.
- `lawlor-sher-2026` and `obholzer-2026` lack a `container`. Crossref gives *Eric Miller, Social Scientist and Organisational Consultant*.
- The Whitwell text gives April 5 without a year. The year comes from the page heading.

Opened: OpenAlex records (with abstracts) for 10.4324/9781315013947-39, -13, and -40; 10.1177/001872677502800403; 10.4324/9781003732471-2 and -78; Crossref for the same DOIs except 9781315013947-13, which returned nothing; https://www.johnwhitwell.co.uk/cotswold-community-scrapbook/milestones-eric-miller-1924-2002/
