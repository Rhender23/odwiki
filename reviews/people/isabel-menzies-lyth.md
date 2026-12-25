---
id: person:isabel-menzies-lyth
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: b7ec7e9ae4e0935e
research_hash: 3e7a6312fe10ba1c
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 25
claims_failed: 1
---

## Findings

Required fix:

1. **Claims (second-hand quotation).** 'A patient might be spoken of as "the liver in bed 10" rather than by name [@payne-review]' gives a phrase from the 1959 study without saying it comes through a reviewer. The original was not opened. Payne reports it as a phrase Menzies Lyth heard used in place of a patient's name. Replace with: 'William Payne, reviewing the study, reports that Menzies heard a patient spoken of as "the liver in bed 10" rather than by name [@payne-review].' Change the ledger claim to match.

Checks:

- **Definition: pass.** "A psychoanalyst who studied how institutions handle anxiety" matches Wikipedia ("known for her work on unconscious mechanisms in institutional settings") and the 1990 Montreal abstract.
- **Claims: fail.** All 25 rows were checked. Every excerpt was found; one row fails for the reason above.
- **Summary: pass.** 46 words, plain, and supported.
- **Sources: pass.** All ten exist, and `consulted` matches the research file.
- **Coverage: pass.** Every sentence traces to a ledger row, and the frontmatter facts are supported.
- **Filler: pass.** No praise or stock phrases found.

Notes (not failures):

- `fact_sources.roles` should add `whitwell-2002`. It is the source that calls Menzies Lyth an organizational consultant from the Tavistock Institute. The Times obituary says "a group-relations consultant".
- The body never dates the nursing study. The Lawlor abstract gives 1960 for the *Human Relations* article: "The report appeared in *Human Relations* in 1960 as...". The ledger already has the year.
- The Montreal abstract limits its point to "Non-psycho-analytically oriented consultants". The entry says "Consultants who analyze only roles and structures", which is fair but drops that qualifier.
- `lyth-children` is dated 2002. OpenAlex gives 1995, and Crossref returned nothing. Confirm the year.
- The Payne PDF prints the issue number (249) but no date, as the research file says.

Opened: https://en.wikipedia.org/wiki/Isabel_Lyth ; https://www.johnwhitwell.co.uk/child-care-scrapbook/isabel-menzies-lyth/ ; https://www.johnwhitwell.co.uk/cotswold-community-scrapbook/milestones-eric-miller-1924-2002/ ; https://blogs.bmj.com/bmj/2014/01/09/richard-smith-work-from-the-1950s-that-can-help-us-reform-healthcare-today ; https://www.crimeandjustice.org.uk//sites/default/files/2025-05/PSJ%20249%20Social%20systems_0.pdf (these four through WebFetch); OpenAlex records (with abstracts) for 10.4324/9780429479076-5, 10.4324/9780203135129-24, 10.1177/1359104509339545, 10.4324/9780429480300-10, 10.1177/1350508416668191.
