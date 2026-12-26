---
id: model:cynefin
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: b08adc273668bd84
research_hash: 9b70a54b1dec035d
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 43
claims_failed: 0
---

## Findings

**Coverage: fail.** One statement has no ledger support.

1. "Simon French, an operational research scholar, describes the contexts as not entirely distinct, with soft boundaries." Nothing in the ledger describes French's field. The article gives the author's address as the Department of Statistics, University of Warwick. Replace with: "Simon French, writing in an operational research journal, describes the contexts as not entirely distinct, with soft boundaries [@french-2015]."

**Definition: pass.** It names a sense-making framework, what it sorts (situations), and the basis for sorting (the relation of cause and effect). The Welsh word and its meaning are covered.

**Claims: pass.** All 43 rows checked, none failed. Wikipedia and Kempermann were read directly. Kurtz and Snowden, Snowden (2002), Snowden and Boone, and van Beurden match their abstracts. The four French excerpts were confirmed on p. 1638 through a page-reading tool.

**Summary: pass.** Under 60 words. The five kinds, IBM, 1999, and group use are supported.

**Sources: pass.** All seven exist, and `consulted` matches the research file. Volumes and issues match OpenAlex.

**Filler: pass.** No praise or padding found.

Notes, not failures:

- "Leaders act first to restore order": the abstract says "establish order". Use "establish".
- The first names Joseph Firestone and Mark McElroy are in Wikipedia's reference list but not in the ledger row. Add them there.
- Origin, dates, and most criticisms rest on Wikipedia alone. The entry labels the criticisms as reported, which is right.

URLs opened: https://en.wikipedia.org/wiki/Cynefin_framework; https://pmc.ncbi.nlm.nih.gov/articles/PMC5694547/; the Springer PDF of French (2015); OpenAlex records for 10.1147/sj.423.0462, 10.1108/13673270210424639, 10.1057/jors.2015.21, 10.1093/heapro/dar089, and W2193306100.
