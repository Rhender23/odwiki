---
id: method:intergroup-conflict-resolution
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: 65f9ff46977b4978
research_hash: 78d9dd33da1736b5
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 34
claims_failed: 1
---

## Findings

**Failures (fix all)**

1. Sources: `fisher-2000` is the wrong edition and year. The PDF opened is the second edition, 2006, pp. 176-196: its printed pages run 176 to 196, its file stamp is 5/25/06, and it cites works from 2003 and 2004. Fisher's CV lists the 2006 second edition at pp. 176-196. The 2000 first edition is pp. 166-184. Replace `year: 2000` with `year: 2006`, add `pages: 176-196` and `publisher: Jossey-Bass`, set the container to "The Handbook of Conflict Resolution: Theory and Practice (2nd ed.)", and rename the id to `fisher-2006` everywhere in the entry and the research file. Correct the ledger note "Year taken from the Beyond Intractability summary page" and the "2000" dates in the research prose.
2. Claims: ledger row "When objective interests dominate, parties may move to negotiation or mediation", excerpt "negotiation or mediation". That string is not in the source (asked twice). The substance is there: if analysis shows that "objective interests predominate" and the parties are willing to settle, they may move into a "negotiation mode", and will more likely need a mediator. Replace the excerpt with "objective interests predominate". Replace the entry sentence with: "When objective interests dominate and the parties are willing to settle, they may move to negotiation, more likely with a mediator's help [@fisher-2006]."
3. Coverage: "No single procedure covers the field." No citation and no ledger row. Cut. Start the section with "Fisher groups the work into three phases: analysis, confrontation, and resolution".

**Checks**

- Definition: pass. A method, at the level of groups in an organization, with comparison of perceptions and work on differences. Blake's final procedure (each group builds a picture of itself and the other, and representatives exchange them) and the image exchange in Golembiewski and Blumberg both support it.
- Claims: all 34 rows checked; 33 hold, 1 fails (item 2).
- Summary: pass. Under 60 words; "around 1960" fits the 1961 works.
- Filler: pass.

**Notes (not failures)**

- "Power conflicts are not resolvable at first and often end in victory for one side and defeat for the other" leaves out Fisher's other outcome. Better: "...or in a tense stalemate."
- The exchange of pictures is the part of Blake's 1961 account closest to the definition, but the list mentions only accurate representatives. Suggested item: "Each group builds a picture of itself and of the other, and representatives exchange these pictures accurately." This needs a ledger row.
- Blake's lecture does not say who used the methods in the four conflicts. The entry's passive wording is right.
- `bolton-lindberg-1971`: the publisher is the Council of Planning Librarians; "Exchange Bibliography No. 187" is the series. `blake-1961`: "Alfred Korzybski Memorial Lecture" is the event, not a publisher.
- `blake-mouton-1961` can carry its DOI: 10.1287/mnsc.7.4.420.

**Opened**

- https://time-binding.org/resources/documents/gsb-28-29-blake.pdf
- https://ombuds.columbia.edu/sites/default/files/content/pics/30%20Anniv/_Intergroup%20Conflict.pdf-%20Fisher.pdf
- https://brocku.ca/MeadProject/Sherif/Sherif_1958a.html
- https://files.eric.ed.gov/fulltext/ED101434.pdf
- https://www.american.edu/uploads/docs/CV-Fisher2024.pdf (edition check)
- https://www.beyondintractability.org/artsum/fisher-intergroup (edition check)
- OpenAlex abstracts: 10.1287/mnsc.7.4.420, 10.1177/002188636700300407, 10.1177/0022002783027002005, 10.1177/002188637300900403
