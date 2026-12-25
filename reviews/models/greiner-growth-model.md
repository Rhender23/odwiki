---
id: model:greiner-growth-model
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 8fd744435c16f9e4
research_hash: 203d953a3c957d05
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 38
claims_failed: 1
---

## Findings

- Definition: pass. It names a stage model of organizational growth and its distinguishing feature, evolution followed by revolution. It is not circular. The two borrowed-sounding terms, evolution and revolution, are explained as Greiner uses them.
- Claims: fail. All 38 rows were checked; 1 failed because the entry says more than the source.
  1. Failed sentence: "The model belongs to a family of life cycle models that picture organizations moving through stages from birth to maturity [@phelps-2007]." The Phelps abstract, the only part read, describes growth in "organismic terms describing transitions through a series of stages, from birth to maturity" but never mentions Greiner. The Greiner article does not call its own model a life cycle model either.
     Replace with: "Life cycle models of organizations also picture growth as a series of stages, from birth to maturity [@phelps-2007]."
- Summary: pass. 53 words, plain, with definition, origin, and key idea, each supported by the Greiner article.
- Sources: pass. All four exist and are described accurately. `consulted` matches the research file.
- Coverage: fail, for the sentence above only: no ledger row places Greiner's model in the life cycle family. `originators` and `introduced` are supported by the headnote and are listed in `fact_sources`.
- Filler: pass. None found.

Notes (not failures):
- "cookie cutter solution or panacea": the reading tool reports the PDF as printing "cookie-cutter", with a line break at the hyphen. Use "cookie-cutter" in the entry and ledger, or drop the quotation marks.
- The five phase names in the table (Creativity, Direction, Delegation, Coordination, Collaboration) were confirmed in the article, but no ledger row lists them. Add one.
- The commentary also says later research found the phases in professional service firms. The entry reports only that the article was mainly about industrial and consumer goods companies; adding the later finding would balance it.
- "[[concept:organization-design|organizational]] growth" links a word that does not name the target.
- The Greiner article was checked through a page-summarizing tool that confirmed each passage with short quotations.

URLs opened:
- https://naturalsciences.ucmerced.edu/sites/g/files/ufvvjh1296/f/page/documents/evolution_and_revolution_as_organizations_grow.pdf
- https://api.openalex.org/works/doi: and https://api.crossref.org/works/ for 10.1111/j.1468-2370.2007.00200.x, 10.15728/bbr.2024.2060.en
- An OpenAlex title search for the Greiner article (volume 76, issue 3)
- https://en.wikipedia.org/wiki/Larry_E._Greiner
