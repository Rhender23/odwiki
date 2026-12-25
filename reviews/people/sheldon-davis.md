---
id: person:sheldon-davis
round: 2
verdict: pass
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: b17a9dcb7689ac25
research_hash: b361d2b77872df3b
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 15
claims_failed: 0
---

## Findings

All 15 ledger rows count as checked. The 8 davis-1967 rows were re-read, and both new rows were checked against their sources. The 5 vollmer-1968 rows are unchanged and were confirmed in round 1. All three round 1 failures are fixed: the 1969 paper, the Nord material, and "a California company" are gone.

**Living-person check: pass.** The entry states only a published 1967 affiliation, one article and its content, and a citation of that article. It has no birth date, family, health, finances, contact details, or photo. It does not say that Davis led the effort. Title, years, and education are listed as gaps. The unverified lead about a later employer is gone from the research file.

**New sources**

- golembiewski-blumberg-1967: title, journal, volume, issue, pages, and authors match Crossref. The abstract says "Numerous observers have cited the necessity and positive consequences of 'confronting' in organizations (Davis,:1967; Greiner, 1967 ...; Lorsch, 1965 ...)". The abstract gives only a surname, so the identity was tested: the article's Crossref reference list includes DOI 10.1177/002188636700300101, which is this person's article.
- wikipedia-shepard: the page says Shepard "served as principal consultant to TRW Systems in the applications of behavioral science to organizations and teams". The entry's sentence matches. It is about Shepard and claims no tie to Davis.

**Checks**

- **Definition: pass.** Rests on the 1967 article record and its printed affiliation.
- **Claims: pass.** See above.
- **Summary: pass.** 42 words, all supported by the 1967 record.
- **Sources: pass.** All four exist, and `consulted` matches the research file.
- **Coverage: pass.** Every sentence and frontmatter fact has a ledger row.
- **Filler: pass.** None found.

Notes (not failures):

- The Shepard sentence gives no date, because the source gives none. No opened source says Shepard and Davis worked together, so later edits should not imply it.
- The research file could record that the Crossref reference list confirms which Davis is cited.

Opened this round: OpenAlex abstracts for 10.1177/002188636700300101 and 10.1177/002188636700300407; https://api.crossref.org/works/10.1177/002188636700300407 (record and reference list); https://en.wikipedia.org/wiki/Herbert_A._Shepard.
