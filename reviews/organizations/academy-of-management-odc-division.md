---
id: organization:academy-of-management-odc-division
round: 2
verdict: pass
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: 0f218b6e6e56c2bf
research_hash: 4687e36840080cf7
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 18
claims_failed: 0
---

## Findings

Method: OpenAlex, Crossref, archive.org, and ERIC texts were read directly. Other pages were read through a page-summarizing tool that quotes short passages or confirms an exact phrase, and some of its answers came from stored copies.

The round 1 failures are fixed.

- **Claims: pass.** 18 rows. 12 unchanged rows carry forward. The three changed rows and the three other rows from the 2027 call were checked again:
  - Pavez: Crossref lists Ignacio Pavez, Lindsey Godwin, and Gretchen Spreitzer. The entry and ledger now name all three. The argument itself was confirmed in the abstract in round 1.
  - Academy newsletter: "All of these Divisions still exist today, however, several of them have changed their names over the years." The source line is dated 1986 and names the Academy's 50th anniversary. The entry now dates the statement correctly.
  - 2027 call: "87th Annual Meeting of the Academy of Management (AOM 2027)", the city of Vienna, "a focus on how organizations can become flourishing human systems", and "call for new approaches, studies and themes" were all found at the new address.
- **Sources: pass.** The missing author is added, and volume 57, issue 4, pages 459-470 match the OpenAlex details recorded in round 1. The call's address now opens the 2027 text. `founded` now cites only the newsletter, which gives the date.
- **Definition: pass.** Unchanged. It names a division of the Academy and its members.
- **Summary: pass.** 49 words; unchanged and supported.
- **Coverage: pass.** Every sentence traces to a ledger row.
- **Filler: pass.** None found in the changed sentences.

Note (not a failure): greenwood-2015 supports the 1971 list, not the month of January.

Opened this round:
- https://api.crossref.org/works/10.1177/00218863211049836
- https://aom.org/about-aom/newsletters/academy-news/academy-news/2021/05/21/academy-news-20-may-2021
- https://www.aom.org/?p=15252
