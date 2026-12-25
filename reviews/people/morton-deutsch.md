---
id: person:morton-deutsch
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 8627bc7350d030b5
research_hash: 0703345e7481378c
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 52
claims_failed: 1
---

## Findings

**Verdict: fail**, on one overstated claim and one incomplete author list.

### Failures

1. Claims (1 row). "Márta Fülöp argues that Deutsch's work set a lasting frame for competition research". The abstract says the work shaped the field's "vezető és többségi paradigmáját" (leading and majority paradigm). It does not say lasting, and it goes on to describe a paradigm change from the 1990s. Replace with: "The Hungarian psychologist Márta Fülöp argues that Deutsch's work shaped the leading view in competition research [@fulop-2008]. In that view, competition and cooperation are opposites, and competition has only one dimension [@fulop-2008]."
2. Sources. `deutsch-1992` lists Morton Deutsch as sole author. The title page of ED359272 names seven authors: Morton Deutsch, Nidhi Khattri, Vernay Mitchell, Lela Tepavac, Quanwu Zhang, Eben A. Weitzman, and Robin Lynch. ERIC lists "Deutsch, Morton; And Others". Set `authors` to all seven. The text can still credit Deutsch, because a footnote says chapter II "was prepared by Morton Deutsch".

### Checks

- Definition: identifies the person by dates, nationality, and fields, as the Wikipedia lead does.
- Claims: 52 of 52 rows checked, 1 failed (above). Both ERIC reports and the Wikipedia article were read directly. The Pruitt, Fülöp, and *Resolution of Conflict* abstracts were read in OpenAlex. Johnson, Coleman, and Pippert were read through WebFetch, which confirmed every passage, some of them in paraphrase.
- Summary: 46 words. Every statement is supported.
- Coverage: every factual sentence traces to a ledger row. `born`, `died`, `roles`, and `affiliations` are supported by their `fact_sources`.
- Filler: no phrase from `src/lib/quality.js`.

### Notes (not failures)

- Birth date: Wikipedia gives February 4, 1920, and Coleman gives March 4, 1920. Using only the year is right, but `gaps` is empty. Add a gap with the item "Exact birth date".
- `deutsch-1973` is dated 1977, which matches the DOI record. Wikipedia dates the book's publication to 1973, so readers may be confused by the later year.
- Doctoral students: Coleman says "over 70" and Wikipedia says "nearly 70". "About 70" would fit both.

### Opened

- https://files.eric.ed.gov/fulltext/ED359272.pdf
- https://files.eric.ed.gov/fulltext/ED359271.pdf
- https://api.openalex.org/works/doi:10.12987/9780300159356 (publisher's description)
- https://ncmr.lps.library.cmu.edu/article/328/galley/331/download
- https://www.tc.columbia.edu/articles/2018/february/morton-deutsch-is-recalled-by-peter-coleman-in-american-psychologist
- https://www.psychologicalscience.org/observer/a-career-in-social-psychology-an-address-by-morton-deutsch
- https://en.wikipedia.org/wiki/Morton_Deutsch
- https://api.openalex.org/works/doi:10.1177/014616727800400216 and https://journals.sagepub.com/doi/10.1177/014616727800400216 (abstract)
- https://api.openalex.org/works/doi:10.1556/pszi.28.2008.2.2 (abstract, in Hungarian)
