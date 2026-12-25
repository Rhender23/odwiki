---
id: concept:group-relations
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 6e4db6be91359a4a
research_hash: fe394ce7e7d66bf9
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 31
claims_failed: 4
---

## Findings

All 31 ledger rows were checked. Four fail.

- **Claims: fail (4 rows).**
  1. rioch-1975, p. 2, "Rice's directorship shaped a shift toward leadership and authority."
     - The excerpt ("to provide members with opportunities to learn about the nature of authority") is real text but does not mention Rice or a shift, so it does not support the claim. The entry does not use this row.
     - The source does support the claim elsewhere on p. 2: under Rice's directorship the model went through two major changes, and "The first has to do with leadership and authority." Replace the excerpt with that sentence, or delete the row.
  2. fraher-2002, p. 20. Sentence: "Amy Fraher calls [[person:wilfred-bion|Wilfred Bion]] the father of the group relations movement [@fraher-2002]."
     - Fraher reports a general view: Bion "is widely regarded as the 'father of the group relations movement.'"
     - Replace with: "Amy Fraher writes that [[person:wilfred-bion|Wilfred Bion]] is widely regarded as the father of the group relations movement [@fraher-2002]." Correct the ledger claim and excerpt to match.
  3. fraher-2002, p. 28. Sentence: "The tradition also drew heavily on [[concept:open-systems|open systems]] theory, then new [@fraher-2002]."
     - The subject in Fraher is "the work of the Tavistock Institute", not the group relations tradition.
     - Replace with: "The work of the Tavistock Institute was heavily influenced by [[concept:open-systems|open systems]] theory, then new [@fraher-2002]." Correct the ledger claim to match.
  4. fraher-2002, pp. 20-25, "Fraher describes Bion's basic assumption modes as central to this background."
     - The excerpt is only the two words "basic assumption", which supports nothing. Pages 24-25 describe the three modes as part of Bion's group theory. No sentence was found on pp. 24-28 calling them central or saying conferences use them.
     - Entry sentence: "Bion's [[concept:basic-assumption-groups|basic assumptions]] are part of this background [@fraher-2002]." Replace with: "Fraher's history also describes Bion's three [[concept:basic-assumption-groups|basic assumptions]]: dependency, pairing, and fight-flight [@fraher-2002]." Give the row a real excerpt from pp. 24-25.
- **Coverage: fail.**
  - "The best-known event is the Leicester conference": no source or ledger row says best-known. Replace the sentence with: "The Leicester conference is an intensive two-week residential event devoted to experiential learning about group and organizational behavior [@miller-2004]."
  - "...OFEK, an Israeli association that runs its own conferences [@miller-2004]": Miller says "an annual international conference jointly sponsored by the Institute from 1988 onwards", so the conference is shared, not OFEK's own. Replace with: "The Tavistock Institute also helped establish OFEK, an Israeli association. The two have jointly sponsored an annual international conference since 1988 [@miller-2004]."
- **Definition: pass.** Names the kind (an approach to experiential learning), the setting (a temporary conference), and the object of study (authority and leadership in groups). Not circular.
- **Summary: pass.** Under 60 words. The 1957 date and both founders are confirmed by Miller and Rioch.
- **Sources: pass.** All six exist and are described accurately.
- **Filler: pass.** None found beyond "best-known", listed above.

Notes (not failures):
- rioch-1975: the page names the reader's editors, A. Colman and W. Bexton. They could be added.
- wallach-2014: OpenAlex gives a first page of 13. The entry has no pages.
- Rioch calls "primary task" "one of Rice's central concepts". The entry could credit Rice.

Opened: https://csudh.edu/Assets/csudh-sites/group-relations/documents/preconference-reading/Selections%20from%20Rioch,%201975.pdf and https://digital.sandiego.edu/cgi/viewcontent.cgi?article=1697&context=dissertations (both WebFetch, short quotes only) ; https://api.openalex.org/works/doi:10.4324/9780429474415-2 ; https://api.openalex.org/works/W744250704 ; https://api.openalex.org/works/doi:10.4324/9781003196082-3 ; https://api.openalex.org/works/doi:10.1192/pb.bp.107.017699
