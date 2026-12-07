---
id: person:fred-emery
round: 2
verdict: fail
reviewed: 2026-12-07
reviewer_model: claude-sonnet-5-5
entry_hash: 880d7090536bd2b6
research_hash: 42e10c80002d615e
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 28
claims_failed: 1
---

## Findings

Round 2. The Davies SAGE sentence is gone from the entry, and davies-2014 is no longer in the entry's sources or ledger rows. No sentence now lacks ledger support. One wording problem remains.

**FAIL (claims): the "later at ANU" wording implies Trist was at ANU.**
- Opening paragraph: "He worked with Eric Trist at the Tavistock Institute of Human Relations in London and later at the Australian National University (ANU) [@crombie-1997]."
- Read as one sentence, "with Eric Trist ... and later at ANU" says Emery worked with Trist at both places. Crombie (Obituaries Australia) places Trist only at the Tavistock: "in 1958 he joined Eric Trist" there. The ANU post (senior research fellow, July 1969 to November 1979, in Sociology, then from 1974 at the Centre for Continuing Education) is described without Trist. No source opened puts Trist at ANU.
- The summary ("He worked with Eric Trist at the Tavistock Institute in London, then at the Australian National University") has the same ambiguity, to a lesser degree.
- Suggested fix: split it, for example "He joined Eric Trist at the Tavistock Institute of Human Relations in London in 1958 [@crombie-1997]. He was later a senior research fellow at the Australian National University (ANU) [@crombie-1997]." Make the summary say "He worked at the Tavistock Institute in London, where he joined Eric Trist, and later at ANU."
- Note: the Contributions section ("Emery and Trist joined Thorsrud on a planning committee", the 1965 paper) and the Trist 1963-65 co-authorship are supported separately and are not affected.

**Claims (28 of 28 ledger rows checked, 1 failure above, which is a wording issue and not a mismatch with a ledger excerpt).**
- crombie-1997 (10 rows): reopened the Obituaries Australia page. Birth 27 August 1925 at Narrogin, death 10 April 1997 at Cook aged 71, University of Western Australia in the life summary, Melbourne first appointment, 1958 joining Trist, ANU fellowship July 1969 to November 1979 and CCE from 1974, Norway field test with Thorsrud, Macquarie honorary DSc on 25 September 1992, independent scholar: all present as stated.
- emery-1980 (5 rows): four levels by causal texturing, Washington 1963 presentation, no reaction, "turbulent environment" caught the eye, over 220 citations since 1966: all present.
- trist-1981 (6 rows): 1959 monograph with first generalized model, joint optimization, planning committee with Thorsrud, 1952 sabbatical and six pits, "participant design" 1974 and 1976, "On Purposeful Systems" with far-reaching influence: all present. The entry says the book was written with Ackoff, which matches the citation "Ackoff and Emery, 1972".
- m-emery-2016 (6 rows): 1959 search conference for aero-engine merger, 1971 aircraft factory, two overlapping working relationships, left school top student at 14, matriculation by night classes, causal texture definition: all present.
- baburoglu-1997 (1 row): abstract only, matches "fifth level". The entry cites it only for that claim and Babüroğlu's argument that four levels were not enough, which the abstract supports.

**Coverage (pass).** Every factual sentence traces to a ledger row. Frontmatter facts (born, died, roles, affiliations, known_for, studied_with) are listed in fact_sources and supported by crombie-1997, trist-1981, emery-1980, and m-emery-2016. The "Trist was one of his closest collaborators" sentence matches the obituary. The statement that he died aged 71 appears in the obituary.

**Definition (pass).** The opening names him as an Australian social scientist, a kind-of-thing definition that is neither circular nor too broad for a person entry.

**Summary (pass).** About 55 words, plain language, no unexplained jargon beyond a gloss of "sociotechnical" and "turbulent". Wording point above is noted but the summary makes no claim a source contradicts.

**Sources (pass).** All five entry sources exist and are described accurately. `consulted` values match the research file (full-text for four, abstract for baburoglu-1997). Note: the research file still lists davies-2014 under sources_read and in prose; it is not cited by the entry, so this is harmless.

**Filler (pass).** No stock phrases or praise. The Assessment section uses sourced reception and one sourced critique.
