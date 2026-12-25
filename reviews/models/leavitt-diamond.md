---
id: model:leavitt-diamond
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 38f3614abaa8580c
research_hash: 09ff936562b1f12c
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 26
claims_failed: 3
---

## Findings

Round 1. **Three ledger rows fail: two present words as Leavitt's own that the source does not show to be, and one names coauthors who do not exist.** The rest is supported.

### Failures

1. **Claims (a paraphrase called a quotation).** "Lyytinen and Newman quote Leavitt: "Changing one component will result in compensatory or retaliatory adaptive changes in the others"". In the paper this sentence has no quotation marks. It is Lyytinen and Newman's own sentence, with a citation to Leavitt (1964, p. 55). Checked twice.
   - Entry: "Lyytinen and Newman, citing Leavitt, write: "Changing one component will result in compensatory or retaliatory adaptive changes in the others" [@lyytinen-newman-2006]."
   - Ledger claim: "Citing Leavitt (1964), they write that changing one component brings compensatory or retaliatory changes in the others."
2. **Claims and coverage (drill presses).** "tools, in Leavitt's words "problem solving inventions like work measurement, computers, and drill presses"". The table puts the phrase in quotation marks but does not say whose words they are. A separate column lists "General: Leavitt 1964, Perrow 1979", with no page.
   - Entry: "**Technology:** tools, which the authors describe with a quoted phrase, "problem solving inventions like work measurement, computers, and drill presses" [@lyytinen-newman-2006]."
   - Ledger claim: "They define technology as tools, using a quoted phrase about problem-solving inventions whose author the table does not single out."
3. **Claims (Wigand).** The ledger says "Wigand and coauthors proposed an Organizational Interaction Diamond model". Dianne Lux Wigand is the only author. The entry is right. Change the ledger claim to "Wigand proposed", and correct "Wigand and coauthors" and "Wigand et al." in the research notes.

### Checks

- **Claims: fail.** All 26 rows were checked; the three above failed.
- **Coverage: fail.** "In Leavitt's words" has no support. Every other factual sentence has a row.
- **Definition: pass.** Names a model, its object (an organization), and its four variables. Not circular, and not defined by effects. The unknown origin of the diamond name is a gap.
- **Summary: pass.** Under 60 words, plain, and consistent with the 1964 and 1965 datings and the Smith abstract.
- **Sources: pass.** All seven exist. Crossref confirms the Kwiatkowski record, including the name Fandrejewska-Nowakowska.
- **Filler: pass.** None found.

### Notes (not failures)

- Crossref dates the Routledge handbook record 2013, a reissue; OpenAlex dates the chapter 1965. The record pairs the 1965 date with the reissue publisher.
- Wigand's paper grounds its model in Chandler (1962), Leavitt and Bahrami (1988), and the MIT90s project. "Builds on Leavitt" matches its title but is not the whole basis.
- The Kwiatkowski claims come from the abstract; `consulted: abstract` would be more exact than `excerpt`.
- The AIS library dates the Lyytinen and Newman paper 2008; the paper's reference line says 2006.

### Opened this round

- OpenAlex records and abstracts: 10.4324/9780203629130-31, 10.1108/01435129210020352, 10.29119/1641-3466.2026.245.11, and Wigand 2007
- Crossref records: 10.4324/9780203629130-31, 10.29119/1641-3466.2026.245.11
- https://en.wikipedia.org/wiki/Harold_Leavitt (read directly)
- https://aisel.aisnet.org/cgi/viewcontent.cgi?article=1119&context=sprouts_all (WebFetch; answers in part paraphrased)
- https://aisel.aisnet.org/cgi/viewcontent.cgi?article=1797&context=amcis2007 (WebFetch)
- https://courses.worldcampus.psu.edu/welcome/wfed582/001/content/04_lesson/03_page.html (WebFetch)
