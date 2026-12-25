---
id: organization:center-for-creative-leadership
round: 2
verdict: pass
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: 792344781c60beae
research_hash: 47eee66927721956
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 22
claims_failed: 0
---

## Findings

Method: OpenAlex, Crossref, archive.org, and ERIC texts were read directly. Other pages were read through a page-summarizing tool that quotes short passages or confirms an exact phrase, and some of its answers came from stored copies.

Both round 1 failures are fixed.

- **Claims: pass.** 22 rows. 18 unchanged rows carry forward, along with the gurvis-2016 row, whose page was corrected to p. 4, where round 1 read it. Three rows were re-read:
  - NCpedia: "started in 1935 by North Carolinia businessman H. Smith Richardson and his wife, Grace Jones Richardson". The entry now names both.
  - NCpedia: "established the Center for Creative Leadership to study and teach creativity and leadership".
  - Oral history page: "In early 1999, the SOHP completed a detailed oral history examination of the" Center.
- **Sources: pass.** The oral history page is headed "Center for Creative Leadership", and the entry now uses that title. Crossref confirms the added details: johnson-2018 is 29(4), 383-402, and clardy-2018 is 17(2), 153-178.
- **Definition: pass.** Unchanged. It names a nonprofit organization and what it does.
- **Summary: pass.** 47 words; unchanged and supported.
- **Coverage: pass.** Every sentence traces to a ledger row.
- **Filler: pass.** None found in the changed sentence.

Notes (not failures):
- The oral history page has no date. It says the Center is "now celebrating its thirtieth anniversary", so the text is from about 2000. The year 2026 in the source record is the year it was read.
- The 70-20-10 page also says the Center extended its findings to other countries. Adding that would be fairer.

Opened this round:
- https://ncpedia.org/node/3431
- https://www.ibiblio.org/sohp/projects/other/ccl.html
- https://api.crossref.org/works/10.1002/hrdq.21330
- https://api.crossref.org/works/10.1177/1534484318759399
