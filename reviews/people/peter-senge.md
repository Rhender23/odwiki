---
id: person:peter-senge
round: 2
verdict: fail
reviewed: 2026-12-16
reviewer_model: claude-sonnet-5-5
entry_hash: 93550b05ecfc9197
research_hash: 9d3fc864c400b83a
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 37
claims_failed: 1
---

## Findings

**Claims: fail.** The sentence "Smith describes Senge as very heavily dependent on the work of the physicist David Bohm" (ledger row: "Smith describes Senge as very heavily dependent on the physicist David Bohm") says more than the source. I opened the infed page. The words "very heavily dependent on the work of the physicist, David Bohm" describe what Senge's notion of dialogue in The Fifth Discipline depends on, not Senge or his approach as a whole. The entry drops that limit. Fix: say that Smith finds Senge's notion of dialogue very heavily dependent on Bohm's work. Check that `influenced_by: person:david-bohm` is worded to match.

Other checks:
- Claims: the other 36 of 37 rows matched. MIT Sloan page (title, founding chair of SoL, Academy for Systemic Change cofounder, shared understanding, degrees, fieldbooks/Presence/Necessary Revolution, two million copies, HBR 75 years, 24 people); Senge 2016 (Principles of Systems class, National Economic Model team, spring 1978, learned from how Jay was, personal and shared vision, ten-years title); Fisher 2005 (bestsellers, Doubleday 1990, instructor, system dynamics definition, distinction Forrester rejects, concern justified, high ground, impatient); MIT News 1998 (1991 research center, Center for Organizational Learning, AT&T and IBM, chairman and senior lecturer); SSIR 2015 (catalyzes collective leadership, reactive problem solving to co-creating, author note); Garvin (popularized, component technologies, reverential and utopian, far too abstract); Smith (cornerstone, no social justice consideration); Caldwell abstract via OpenAlex.
- Coverage: every other factual sentence traces to a ledger row. The `gaps` item (academic posts 1978-1990) is a plain claim and its note stays off the page. Frontmatter fact_sources match.
- Definition: not applicable to a person entry; the page states what Senge does and has done.
- Summary: pass. 51 words, plain language, all statements supported (Forrester ten years, 1990 book, SoL founding chair, system leaders).
- Sources: pass. All eight exist and are described accurately; `consulted` matches the research file (Caldwell abstract only, used only for the stated abstract claim).
- Filler: pass. No back-office talk in visible text.
- Living persons: pass. Only professional facts; no birth year, family, health, finances, contact details, or photo.
