---
id: person:fred-emery
round: 3
verdict: fail
reviewed: 2026-12-07
reviewer_model: claude-sonnet-5-5
entry_hash: b85501c87614ebb3
research_hash: 42e10c80002d615e
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 28
claims_failed: 2
---

## Findings

Round 3 re-check from scratch. Opened this session: Obituaries Australia page and its life-summary page (Crombie 1997), Emery 1980 Citation Classic (Garfield library PDF), Trist 1981 (archive.org PDF), Merrelyn Emery 2016 (PDF), Babüroğlu 1997 abstract (Bilkent repository). The person is deceased (died 1997), so the living-person rules do not apply; the entry contains only professional facts and life dates, and no contact, family, health, or finance details.

**FAILED CLAIM 1 (Babüroğlu).** Entry: "Oğuz Babüroğlu argued that four levels were not enough. He proposed a fifth level of organizational environment beyond the Emery-Trist scheme [@baburoglu-1997]." The abstract says the paper "develops a conceptual scheme to extend the Emery-Trist levels of organizational environments to a fifth level," motivated by "mounting evidence of maladaptive responses to turbulent environments." It does not say the four levels are insufficient. The ledger row supports only the extension to a fifth level. Fix: drop "argued that four levels were not enough" and keep "proposed a fifth level."

**FAILED CLAIM 2 (education).** Entry: "The University of Western Australia is among the places he studied [@crombie-1997]." Ledger: "His education included the University of Western Australia," from the obituary's life summary. I opened the obituary page and its life-summary page; the Education field there is listed with no value and neither page names the University of Western Australia (or any school). I could not confirm this claim in the cited source. Fix: remove the sentence, or cite a source I can open. (The 1925 birth, Narrogin, and 10 April 1997 death at Cook, aged 71, do appear on the life-summary page.)

Checks that passed:
- Claims: all 28 ledger rows checked, 2 failed (above). Confirmed in text: Crombie (Melbourne appointment, 1958 joined Trist, ANU July 1969 to November 1979, Centre for Continuing Education from 1974, "open socio-technical systems theory" field-tested in Norway with Thorsrud, Macquarie honorary DSc 25 September 1992, independent scholar, citation classic); Emery 1980 (four levels by causal texturing, Washington 1963 presentation, total lack of reaction, "turbulent" label caught the eye, over 220 citations since 1966); Trist 1981 (1959 monograph first generalized model, joint optimization, Thorsrud planning committee, 1952 six-pits study on sabbatical from Australia, participant design 1974 and 1976, On Purposeful Systems influence); M. Emery 2016 (top student at 14, night classes, two working relationships, causal texture definition, first Search Conference 1959 to merge aero-engine companies, participative design first tried at a government aircraft factory in 1971).
- Trist/ANU wording: the entry says he joined Trist at the Tavistock in 1958 and later was a senior research fellow at ANU; both match Crombie. Earlier failure on this point is fixed.
- Definition and summary: summary is about 55 words, plain, says who he was, where, and what he did; every statement in it traces to a ledger row. Passes.
- Sources: all six exist; consulted levels match. Davies (2014) is in sources_read but not cited, which is fine.
- Coverage: apart from the two sentences above, factual sentences trace to ledger rows; the frontmatter fact_sources match.
- Filler: none found.
