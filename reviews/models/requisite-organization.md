---
id: model:requisite-organization
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: 9a15766a985b18db
research_hash: fe2388e360ded8c6
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 42
claims_failed: 1
---

## Findings

Round 1. **Fails** on one sentence. All 42 ledger rows were checked; the entry overstates one.

### Must fix

1. **Claims.** Entry: "Success at one leading Australian company led others to adopt similar systems, and several are linked to efforts to weaken unions [@mackinnon-2006]."
   - What is wrong: the abstract says "The *apparent* success of the application of his models led other companies to implement similar organizational systems." The ledger row keeps "apparent"; the entry states the success as fact.
   - Replace with: "Apparent success at one leading Australian company led others to adopt similar systems, and several are linked to efforts to weaken unions [@mackinnon-2006]."

### Checks

- **Claims: fail.** See item 1. The other rows support the entry. The five journal abstracts, the Lynch abstract, and Wikipedia were read as source text. Kleiner, Gould, Romme, and the 1990 Harvard Business Review page were checked through WebFetch.
- **Coverage: pass.** Every factual sentence traces to a row. The originator is supported.
- **Definition: pass.** Names the kind (a system), what it applies to (a managerial hierarchy), and its feature (time span sets the levels). "Requisite" is explained.
- **Summary: pass.** Under 60 words and supported.
- **Sources: pass.** All ten exist. OpenAlex confirms the bibliographic details of the six articles with a DOI.
- **Filler: pass.**

### Notes (not failures)

- The ledger excerpt "Stratum I: one day to three months. Stratum V: five to 10 years." is a composite, not a verbatim quote. The article gives both spans, as time horizons.
- Gould's page spells out "seventeen professionals and twenty nonprofessionals". The numbers and the four libraries are right.
- "Fell by about 25 percent": Kleiner says "rapidly dropped 25 percent". "About" can go.
- Kleiner describes the army work as surveys on structure, appraisal, and felt-fair pay by Jaques and colleagues.
- Romme's point concerns Robertson's initial (2007) account of holacracy, which matches "early version".

### Opened

- https://api.openalex.org/works/doi:10.1177/002188638602200402
- https://api.openalex.org/works/doi:10.2307/41165656
- https://api.openalex.org/works/doi:10.1002/aps.115
- https://api.openalex.org/works/doi:10.1002/aps.26
- https://api.openalex.org/works/doi:10.5860/crl_46_03_236
- https://api.openalex.org/works/doi:10.1186/s41469-019-0060-y
- OpenAlex title search for the Lynch thesis (abstract)
- https://en.wikipedia.org/wiki/Requisite_organization
- https://www.strategy-business.com/article/10938 (WebFetch)
- https://crl.acrl.org/index.php/crl/article/download/14112/15558 (WebFetch)
- https://link.springer.com/content/pdf/10.1186/s41469-019-0060-y.pdf (WebFetch)
- https://hbr.org/1990/01/in-praise-of-hierarchy (WebFetch; failed twice, then opened)
