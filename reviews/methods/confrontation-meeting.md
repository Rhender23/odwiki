---
id: method:confrontation-meeting
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: 24528125181ed4f5
research_hash: 1da03e4bb33fb9e7
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 32
claims_failed: 4
---

## Findings

**Failures (fix all)**

1. Claims: "They doubted that the shift in group norms lasted [@croft-barker-1971]." This reverses the source. Page 31 says that *were it not for* data on outcomes from other interventions by the OD unit, which suggest shifts toward more effective teamwork and collaboration, "it would be questionable whether this shift in norms was sustained at all". Replace with: "The follow-up meetings showed how hard it was to sustain the new norms, though data from other interventions suggested a shift toward better teamwork [@croft-barker-1971]." Correct the ledger claim "The authors doubted the shift in norms was sustained", extend its excerpt to include the "were it not for" condition, and correct "The authors doubted the new norms were sustained" and "doubt about lasting change" in the research prose.
2. Claims: "The information-collecting groups were not carefully monitored." The source says the *composition* of the groups "was not carefully monitored": people clustered with their own work groups, giving 8 groups of 4 to 20 instead of 15 groups of 8. Replace with: "The makeup of the information-collecting groups was not carefully monitored, so people clustered with their own work groups." Correct the ledger row to match.
3. Claims (two rows, 25 percent and 59 percent): "Of those rating the confrontation meeting session, 25 percent found it valuable and 59 percent found it of some value [@croft-barker-1971]." The base is wrong. The table's percentages include a "no response" row (valuable 23, some value 55, no value 7, detrimental 3, no response 5), so they are not shares of those who rated it. Replace with: "In the organizers' evaluation, 25 percent marked the confrontation meeting session valuable and 59 percent marked it of some value. These shares count people who gave no response [@croft-barker-1971]." Add the "no response" row to the ledger.
4. Sources: `mit-2000` has the title "Richard Beckhard". The page's headline is "Sloan Adjunct Professor Richard Beckhard dies at age 81". Replace the title.

**Checks**

- Definition: pass. A meeting, at the level of the organization's management group, with its length and its parts. Not circular. The unexplained name is recorded as a gap.
- Claims: all 32 rows checked; 28 hold, 4 fail (items 1 to 3).
- Summary: pass. Under 60 words, and supported.
- Coverage: pass. Every sentence traces to a ledger row. `originators` is supported by both sources in `fact_sources`.
- Filler: pass.

**Notes (not failures)**

- Croft and Barker date Beckhard's design to 1967, which helps with the 1964 or 1967 question. Zand's reference list has no Beckhard entry, so the 1964 date cannot be traced.
- Beckhard's first condition, as Croft and Barker give it, also says that little time is available. The entry leaves this out.
- `croft-barker-1971` lists Richard Duffin, Arnold Falusi, and Phillip Lawrence as working with the two authors.
- `bolton-lindberg-1971`: the publisher is the Council of Planning Librarians; "Exchange Bibliography No. 187" is the series.
- York County is in Ontario, Canada. Saying so would avoid confusion.

**Opened**

- https://files.eric.ed.gov/fulltext/ED056396.pdf (three passes, including p. 31)
- https://pages.stern.nyu.edu/~dzand/ODC%20-a%20Reflection%20v2.pdf
- https://files.eric.ed.gov/fulltext/ED101434.pdf
- https://news.mit.edu/2000/beckhard-0126
- https://www.mindtools.com/a9tknim/beckhards-confrontation-meeting/
