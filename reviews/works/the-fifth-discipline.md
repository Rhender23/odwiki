---
id: work:the-fifth-discipline
round: 2
verdict: fail
reviewed: 2026-12-16
reviewer_model: claude-sonnet-5-5
entry_hash: 1a631b854778edf0
research_hash: 68b09a3465c8206e
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 41
claims_failed: 1
---

## Findings

**Claims: fail.** In the Background section, the sentence "Smith describes Senge as very heavily dependent on the work of the physicist David Bohm" (ledger row: "Smith describes Senge as very heavily dependent on the physicist David Bohm") says more than the source. I opened the infed page. The words "very heavily dependent on the work of the physicist, David Bohm" describe what Senge's notion of dialogue in The Fifth Discipline depends on, not Senge or his approach as a whole. The entry drops that limit. Fix: say that Smith finds Senge's notion of dialogue very heavily dependent on Bohm's work. Check that `influenced_by: person:david-bohm` is worded to match.

Other checks:
- Claims: 40 of 41 rows matched. Fisher (1990 Doubleday, bestsellers, instructor, 2 million copies and easier to read, system dynamics definition, tub feedback loop, servomechanisms inspiring cybernetics, distinction Forrester rejects, concern justified); Senge 2016 (ten years, spring 1978); MIT News 1998; MIT Sloan (HBR 75 years); the Barnes and Noble chapter 1 excerpt (fragmentation, broken mirror, illusion of separate forces, learning organization definition, component technologies, DC-3, rainstorm, personal mastery, de Geus mental models, shared vision); Smith (cornerstone, team learning and dialogue, creative tension, social justice critique); Supel (new concept, shift of mind, myth of the management team, absence of data, odds quite high); Garvin (four rows); Caldwell abstract.
- Coverage: pass apart from the Bohm sentence. Frontmatter fact_sources (Fisher for authors, year, publisher) hold.
- Definition: pass. Says what kind of work it is, who wrote it, and the five disciplines.
- Summary: pass. 57 words, plain, supported.
- Sources: pass. All nine exist; `consulted: excerpt` for senge-2006 matches (chapter 1 only), and the page only attributes chapter 1 material to it.
- Filler: pass. No back-office talk. Note: "later named" for the HBR accolade is not in the source (it says "last 75 years"); drop "later" at next edit.
