---
id: organization:taos-institute
round: 1
verdict: pass
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 6b94e9d2480c94df
research_hash: f276314c1138a8b5
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 27
claims_failed: 0
---

## Findings

**Verdict: pass.**

### Checks

- Definition: names the kind of thing (a nonprofit educational organization) and what it does (develops social constructionist theory and practice). Matches the McNamee article's wording. Not circular.
- Claims: 27 of 27 rows checked, 0 failed. The seven Wikipedia articles were read directly. The Brief History page and Gergen's 2019 review were read through WebFetch, which returned the wording for every row, including the seven founders, 38 books, 30 free books in 12 languages, 120 PhDs, 650 Associates from some 60 countries, 64 grants, and the November celebration in Cancun.
- Summary: 46 words. Founders, period, nonprofit status, and the link with appreciative inquiry are all supported.
- Sources: all nine exist and are described correctly. The Gergen review is by a co-founder, and the body says so.
- Coverage: every factual sentence traces to a ledger row. The conflict over the founding year (1991 or 1993) is stated in the text, and the year is left as a gap. `founders` and `org_status` are supported by their `fact_sources`.
- Filler: no phrase from `src/lib/quality.js`.

### Notes (not failures)

- "an approach to organizational change", describing appreciative inquiry, has no ledger row of its own. The Cooperrider article supports it (it quotes Robert Quinn on the field of organization development).
- The list of activities comes from a mission statement retrieved in 2012. The entry's "have included" is suitably cautious.

### Opened

- https://www.taosinstitute.net/about-us/theoretical-background/brief-history (first 100,000 of 120,000 characters)
- https://www.taosinstitute.net/images/2019-1-Ken%20Gergen-25%20Years%20in%20Review.pdf
- https://en.wikipedia.org/wiki/Mary_Gergen
- https://en.wikipedia.org/wiki/Diana_Whitney
- https://en.wikipedia.org/wiki/Kenneth_J._Gergen
- https://en.wikipedia.org/wiki/Sheila_McNamee
- https://en.wikipedia.org/wiki/Harlene_Anderson
- https://en.wikipedia.org/wiki/David_Cooperrider
- https://en.wikipedia.org/wiki/Norma_Romm
