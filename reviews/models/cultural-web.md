---
id: model:cultural-web
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: 2046cf40415397f3
research_hash: 2ce23a54a3761ed7
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 25
claims_failed: 3
---

## Findings

**Claims: fail.** All 25 rows checked, 3 failed. In each, the text given as a verbatim excerpt is not in Johnson (1992). They read as a tool's paraphrase. The entry's own sentences are supported, so the repair is to the ledger.

1. Row 13 (cases). Excerpt given: "managers' belief that "we are a newspaper" dominating the change debate". Not found. The article has "the dominant belief that 'we are a newspaper'" (p. 33). Replace it with two rows that support the entry's sentence, both source `johnson-1992`: "Company B is a consultancy partnership linked to an accountancy firm." (p. 31) and "Company C is a regional newspaper business operating in a market" (the opening of Case C).
2. Row 14 (Schein). Excerpt given: "paradigm definition draws on E. H. Schein, Organizational Culture and Leadership". Not found. On p. 29 Johnson quotes Schein's definition and marks it with reference 3. Replace the excerpt with "deeper level of basic assumptions and beliefs that are shared by members of an organization" (p. 29) and give the reference in `location`: "E. H. Schein, Organizational Culture and Leadership, p. 6, Jossey Bass (1986)" (p. 35).
3. Row 15 (Quinn). Excerpt given: "Logical incrementalism is attributed to J. B. Quinn". Not found. The article has only the reference "J. B. Quinn, Strategies for Change: Logical Incrementalism, Irwin (1980)." The entry does not use this claim. Cut the row, or use the reference as the excerpt.

**Definition: pass.** It names a diagnostic framework, its level (organization), and what it maps, and it explains "paradigm". Not circular.

**Summary: pass.** Under 60 words. Origin and use are supported.

**Sources: pass.** All five exist and match OpenAlex or the paper itself, and `consulted` matches the research file. OpenAlex gives only the first page (340) for McDonald and Foster, so the last page was not confirmed.

**Coverage: pass.** Every body sentence has a ledger row, counting rows 13 and 14, whose claims are sound.

**Filler: pass.** No praise or padding found.

Notes, not failures:

- `introduced: 1987` rests on the 1989 paper, which says "Johnson (1987) has illustrated" how the paradigm is protected, "as shown in exhibit 1", the cultural web diagram. The paper does not say this was the first presentation, and the 1987 book was not opened. A gap with `item` "First publication of the cultural web" would be honest.
- Row 21 joins three separate phrases with ellipses. Use one continuous excerpt, such as "a fragmentation view which centres on ambiguity and inconsistencies in organisational practices".
- Page locations: rows 4 to 8 are on p. 29, not p. 30, and row 10 is on p. 35, not p. 34.
- Johnson's 1992 prose does not list organizational structure among the elements. The list of six rests on McDonald and Foster, who are cited beside Johnson.

URLs opened: the course-site copy of Johnson (1992) at oeclass.aua.gr and the Cranfield paper at dspace.lib.cranfield.ac.uk, both through a page-reading tool; OpenAlex records for 10.1016/0024-6301(92)90307-N, 10.1002/smj.4250090107, 10.1097/qmh.0b013e3182208943, and W856064852.
