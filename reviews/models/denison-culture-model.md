---
id: model:denison-culture-model
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: d582698c8c0d5181
research_hash: ffda0c3f5ed319f7
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 33
claims_failed: 0
---

## Findings

Round 1. **All 33 ledger rows are supported. One fact in the entry has no row, so coverage fails.**

### Failure

1. **Coverage (OCAI).** "the DOCS and the OCAI, the instrument of the [[model:competing-values-framework|Competing Values Framework]], are converging on similar traits". No ledger row says the OCAI belongs to the Competing Values Framework, and Tan does not say so outright. Wang and coauthors, already opened, support the link: they cite the OCAI to Cameron and Quinn's book, whose title says it is based on that framework.
   - Entry: "A review by Boon Seng Tan says the DOCS and the OCAI are converging on similar traits despite different terms [@tan-2019]. The OCAI comes from Kim Cameron and Robert Quinn's book based on the [[model:competing-values-framework|Competing Values Framework]] [@wang-2024][@wikipedia-culture]."
   - New ledger row: claim "The OCAI is cited to Cameron and Quinn's book Diagnosing and Changing Organizational Culture: Based on the Competing Values Framework."; source wang-2024; location "section 2.4 and reference 18"; excerpt "Cameron KS, Quinn RE. Diagnosing and changing organizational culture: Based on the competing values framework"; read full-text.
   - New ledger row for the first names: source wikipedia-culture; location "references"; excerpt "Cameron, Kim S. ; Quinn, Robert E. (1999). Diagnosing and changing organizational culture: based on the competing values framework". This also covers "Kim Cameron" in the sentence before.
   - Or cut ", the instrument of the Competing Values Framework,".

### Checks

- **Claims: pass.** All 33 rows were checked. The abstracts, Wang, and Wikipedia were read as source text; Tan's body text was checked through WebFetch.
- **Coverage: fail.** See above. Every other factual sentence has a row.
- **Definition: pass.** Names a model, its object (organizational culture), and the four traits. The link to effectiveness is kept out of the definition.
- **Summary: pass.** Under 60 words, plain, supported.
- **Sources: pass.** All ten exist and match their records.
- **Filler: pass.** None found.

### Notes (not failures)

- `fact_sources` lists `introduced`, but the entry has no `introduced` field. Add `introduced: 1995`, which the 1995 abstract supports ("This paper develops a model"), or remove the key. Abane and coauthors refer to "Denison's 1984 model", so an earlier version may exist.
- Slaughter's result is reported in part. The abstract also says innovation moderated the link, and that two of five innovation groups had higher return on assets at high levels of mission and consistency. Suggested addition: "It did find that a company's level of innovation affected the link [@slaughter-2015]." This needs a ledger row.
- Tan's abstract dates the skepticism to the 1990s, as the entry says; the body text says the late 1980s.

### Opened this round

- OpenAlex records and abstracts: 10.1287/orsc.6.2.204, 10.5465/amr.1996.9702100310, 10.1287/orsc.14.6.686.24868, 10.1080/1359432x.2012.713173, 10.1108/lodj-06-2018-0238, 10.1186/s43093-022-00145-5, Duan 2014, and Slaughter 2015
- https://pmc.ncbi.nlm.nih.gov/articles/PMC11095740/ (read directly)
- https://en.wikipedia.org/wiki/Organizational_culture (read directly)
- https://dr.ntu.edu.sg/bitstream/10356/157148/2/In%20Search%20of%20the%20Orgnization%20Culture%20and%20Performance%20Link.pdf (WebFetch)
