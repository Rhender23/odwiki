---
id: work:action-research-and-minority-problems
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: ba86bdcd91371c20
research_hash: 9f0f0dd75227b91c
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 46
claims_failed: 1
---

## Findings

**Verdict: fail, for one citation that does not support its sentence.** Everything else checked out.

1. **Reprint sentence (claims, sources).** The entry says: "It was reprinted in Lewin's Resolving Social Conflicts (1948) [@smith-action-research]."
   - What the source says: Smith's page has only the in-text note "(Lewin 1946, reproduced in Lewin 1948: 202-3)". The title *Resolving Social Conflicts* appears nowhere on the page, and its reference list has no entry for Lewin 1946 or 1948.
   - The fact itself is right. The 1948 book lists chapter 13, "Action Research and Minority Problems", p. 201, in its contents, and its preface credits "Journal of Social Issues, (1946), II, pp. 34-46."
   - Replacement: "It was reprinted in Lewin's [[work:resolving-social-conflicts|Resolving Social Conflicts]] (1948) [@lewin-1948]."
   - Add this source (the record already used in content/works/resolving-social-conflicts.md), with `accessed: 2026-12-23`: id lewin-1948; type book; authors [Kurt Lewin]; editors [Gertrud Weiss Lewin]; year 1948; title "Resolving Social Conflicts: Selected Papers on Group Dynamics"; publisher Harper & Brothers; url https://archive.org/stream/in.ernet.dli.2015.34206/2015.34206.Resolving-Social-Conflicts-Selected-Papers-On-Group-Dynamics_djvu.txt; verified true; consulted excerpt.
   - Ledger: change the last row. source: lewin-1948; location: "Contents, chapter 13, p. 201, and preface"; excerpt: "Journal of Social Issues, (1946), II, pp. 34-46." Add lewin-1948 to `sources_read` (primary, excerpt). In "Citation details", change "the reprint note from the citations on Smith's page" to "the reprint note from the contents and preface of the 1948 book".

What was verified:
- Claims: 46 of 46 rows checked, 1 failed (above). Lewin's article: all passages found on pp. 34-44 at the pages given, including the four functions of fact-finding (p. 38), the three agencies (p. 40), the three groups of delegates (pp. 40-41), and the triangle (p. 42). Bargal, Cherry and Borshuk, and Cooke abstracts, Dege's abstract and reference list, and Smith's three other statements all match.
- Definition: names the kind of work, author, journal, year, and subject.
- Coverage: every sentence has a ledger row; frontmatter facts match fact_sources.
- Summary: under 60 words and supported.
- Sources: all six exist. Consulted values are honest: abstracts are marked abstract, the article excerpt.
- Filler: none.

Notes (not failures):
- "Minority problems" is one sentence, although it is half of the title. The article also argues that raising group self-esteem is a strategic means of improving intergroup relations, and that U.S. relations between groups are tied to international events. Either could be added with a ledger row.
- The summary calls Lewin a "social psychologist", which has no ledger row here. The published Kurt Lewin entry covers it.
- The workers called lack of clarity "perhaps the greatest obstacle", which is stronger than "an obstacle".

Sources opened (all opened):
- http://www.fionawangstudio.com/ddcontent/Instructions/action_research/readings/Lewin_1946_action%20research%20and%20minority%20problems.pdf
- https://infed.org/dir/action-research/
- https://api.openalex.org/works/doi:10.1177/1476750306070101
- https://api.openalex.org/works/doi:10.1111/j.1540-4560.1998.tb01210.x
- https://api.openalex.org/works/doi:10.1177/0018726706066176
- https://link.springer.com/chapter/10.1007/978-3-031-31197-0_2
- https://archive.org/stream/in.ernet.dli.2015.34206/2015.34206.Resolving-Social-Conflicts-Selected-Papers-On-Group-Dynamics_djvu.txt (to check the reprint)
