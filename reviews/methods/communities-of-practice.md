---
id: method:communities-of-practice
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: "claude-opus-5-6"
entry_hash: 5785d29e22ac1e03
research_hash: 3f3c7ba6d358932b
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 41
claims_failed: 2
---

## Findings

**Failures**

1. **Sources and claims.** `hodkinson-2004` has two authors, not one. VOCED, the source of the record, lists Phil Hodkinson and Heather Hodkinson, and the abstract itself says "the authors argue". Add Heather Hodkinson to `authors`, and replace "Phil Hodkinson argues that" with "Phil Hodkinson and Heather Hodkinson argue that". Correct the two ledger claims that say "Hodkinson argues". The record describes a conference paper from OVAL Research, 2004.
2. **Sources.** `wenger-brief` is dated 2009 with publisher "University of Oregon Scholars' Bank". The document shows no date. The repository record gives date issued October 2011 and publisher National Science Foundation (U.S.). Set `year: 2011` and that publisher.
3. **Sources.** `hbswk-cultivating` is dated 2026 with a corporate author. It is an excerpt from a book by Etienne Wenger, Richard McDermott, and William M. Snyder; MBA Depot's record of the article names them, and Li et al. date the book, *Cultivating Communities of Practice*, to 2002. Set those three authors, with Harvard Business School Working Knowledge as the container, and `year: 2002`. In the body, replace "A Harvard Business School Working Knowledge article offers seven principles" with "Wenger, Richard McDermott, and William Snyder offer seven principles". The page itself shows no authors, so add a ledger row citing the source for the names.
4. **Coverage.** "Newcomers move from legitimate peripheral participation, a place at the edge of the work, toward full membership": no ledger row or source supports "a place at the edge of the work", and the cited article describes participation, not a place. Cut those words. Li et al. support this wording instead: "Newcomers start with simple tasks and move toward complex work", cited to `li-2009a`, with a ledger row.
5. **Coverage.** The summary says organizations cultivated such groups "as a way to manage knowledge". No ledger row covers this. The abstract of `li-2009b` supports it: "a concept for understanding knowledge sharing, management, and creation". Add that row, or replace the words with "as a management tool", which `li-2009a` supports.

**Fix in the same pass (not failures)**

- The definition says members "learn how to do it", but the ledger excerpt stops before that. The source sentence continues "and learn how to do it better as they interact regularly". Extend the excerpt.
- The entry uses both "Wenger" and "Wenger-Trayner" without saying they are the same person.

**Passed**

- Definition: names a group, its shared domain and practice, and learning over time; not circular; separated from other groups and from websites.
- Filler: none found.
- Claims: all 41 rows checked; 2 failed on attribution (item 1). The abstract-based rows and Hannington and Govender were matched verbatim. The Wenger, Li (both articles), and Working Knowledge rows were read through WebFetch.

**Opened:** the Wenger PDF and its full record (scholarsbank.uoregon.edu, handle 1794/11736) ; the Li et al. PDFs 1748-5908-4-11 and 1748-5908-4-27 (link.springer.com) ; https://hbswk.hbs.edu/archive/2855.html ; https://www.mbadepot.com/seven-principles-for-cultivating-communities-of-practice/ ; https://www.voced.edu.au/vital_node_create/ngv_37993 ; OpenAlex records W2973463906, 10.1287/orsc.2.1.40, 10.1093/oso/9780199291793.003.0017, 10.1177/1056492613505908, 10.1016/j.infsof.2014.06.008, 10.1111/tct.13699, 10.1186/1748-5908-4-11, 10.1186/1748-5908-4-27
