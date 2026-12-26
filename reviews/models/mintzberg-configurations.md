---
id: model:mintzberg-configurations
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: 2e19f5bec84e69da
research_hash: 7e580cb9170ea694
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 34
claims_failed: 1
---

## Findings

Round 1. **Fails** on one sentence. All 34 ledger rows were checked and every excerpt was found; one is misused in the entry.

### Must fix

1. **Claims.** Entry: "The first five forms were described, under slightly different labels, in 1979 [@mintzberg-1991]."
   - What is wrong: the footnote's "slightly different labels" compares the 1979 names with those in the 1991 article, which uses "entrepreneurial" and "diversified". The entry has only introduced the 1980 names (Simple Structure and so on), so it tells the reader that the 1979 names differed from those. The source does not say that.
   - Replace with: "The first five forms were described in 1979 [@mintzberg-1991]. A 1991 article used slightly different labels, such as entrepreneurial and diversified [@mintzberg-1991]."

### Checks

- **Claims: fail.** See item 1. The other rows support the entry. The 1980, 1993, and 2015 abstracts and the Wikipedia list were read as source text. The 1991 footnotes, the 2024 article, and the Demers chapter were checked through WebFetch.
- **Coverage: pass.** Every factual sentence traces to a row. The originator and the 1979 date are supported.
- **Definition: pass.** Names the kind (a typology), what it applies to (organization structures), and its feature (typical combinations). Not circular and not defined by effects. The origin of "adhocracy" is a stated gap.
- **Summary: pass.** Under 60 words and supported.
- **Sources: pass.** All seven exist. OpenAlex confirms volume, issue, and pages for the 1980 and 1993 articles, and volume and issue for the 2015 one. Mintzberg's own site gives Winter 1991 for the Sloan article.
- **Filler: pass.**

### Notes (not failures)

- The 1993 abstract record gives initials only. OpenAlex author profiles give "D. Harold Doty" and "William H. Glick".
- Demers calls Donaldson "a staunch advocate of the structural contingency school", which supports "a contingency theorist". That wording has no ledger row.
- Wikipedia pairs the missionary form with both ideology and standardization of norms.

### Opened

- https://api.openalex.org/works/doi:10.1287/mnsc.26.3.322
- https://api.openalex.org/works/doi:10.2307/256810
- https://api.openalex.org/works/doi:10.1177/2158244015611185
- https://en.wikipedia.org/wiki/Organizational_structure
- https://sloanreview.mit.edu/?p=2582 (WebFetch)
- https://mintzberg.org/node/190 (WebFetch)
- https://cmr.berkeley.edu/assets/documents/sample-articles/mintzberg-2023-four-forms-that-fit-most-organizations.pdf (WebFetch)
- https://stg2-uk-nocache.sagepub.com/sites/default/files/upm-assets/15520_book_item_15520.pdf (WebFetch)
