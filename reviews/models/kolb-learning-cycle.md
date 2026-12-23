---
id: model:kolb-learning-cycle
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: df73191a7cd8d213
research_hash: b6935362d13ce682
checks: { definition: pass, claims: fail, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 33
claims_failed: 3
---

## Findings

The WebFetch budget ran out during this review. Rows marked "not confirmed" below were not shown to be wrong; they could not be checked, and the brief counts them as failed.

### Problems to fix in the entry

1. **Summary.** "Learning styles, often confused with it, describe which stages dominate." No ledger row says the two are often confused, and no text I opened says so. Replace with: "Learning styles are related to it and describe which stages dominate in a person."
2. **Critiques.** "Miettinen says it is misleading to call the model Lewinian, since Kolb took only direct feedback from a Lewin training seminar". The reason is misreported. Straight after "It is misleading, however, to call this model a Lewinian model," Miettinen writes: "In his presentation Kolb does not refer to Lewin." Miettinen says Kolb worked from Ronald Lippitt's 1949 report of a 1946 seminar led by Lewin, and used it selectively. Replace with: "Miettinen says it is misleading to call the model Lewinian [@miettinen-2000]. Kolb's presentation does not refer to Lewin, and it takes only direct feedback from a report on a seminar Lewin led [@miettinen-2000]." Add the row: claim "Miettinen says Kolb's presentation of the model does not refer to Lewin."; source miettinen-2000; location pp. 57-58; excerpt "In his presentation Kolb does not refer to Lewin."
3. **Origins.** "They also linked it to the sensitivity training and laboratory education of the 1950s and 1960s, the world of T-groups". The passage names sensitivity training and laboratory education. The ledger has nothing on T-groups. Replace with: "They also linked it to the [[method:t-groups|sensitivity training]] and laboratory education of the 1950s and 1960s [@kolb-plovnick-1974]."

### Not confirmed

4. **kayes-2002, two rows** ("Kayes reviewed and extended critiques"; "Kayes argued for preserving experience-based approaches"). The DOI page was refused twice by the fetch budget. No replacement wording is proposed, because nothing shows the sentence is wrong. Open the abstract before passing this entry.
5. **kolb-kolb-2005, "idealized learning cycle or spiral".** I saw "touches all the bases" and that the article describes a spiral. The word "idealized" was not returned. Recheck this phrase.

### Checks

- Definition: pass. It names a model, its subject (learning) and its four stages, and is not circular or defined by effects.
- Claims: 33 of 36 rows checked against opened pages; 3 not confirmed (items 4 and 5).
- Summary: 60 words or fewer; fails on item 1 only.
- Sources: seven of eight opened, with titles, authors and years matching. Fails only because kayes-2002 was not opened.
- Coverage: fails on items 1 to 3.
- Filler: pass. No stock phrases.

### Notes (not failures)

- WebFetch returned paraphrases, not verbatim text, for the kolb-1976, kolb-2013-sage and bergsteiner-2010 pages. The claims match those paraphrases; the ledger excerpts were not matched word for word.
- "Miettinen also argues that observation is shaped by prior concepts": Miettinen reports this as shown by philosophers of science in the 1960s and 1970s. "Miettinen also points to work showing that..." would be closer.
- The definition of learning quoted from the Kolbs is credited there to Kolb (1984).
- The 1974 paper calls the instrument a "self-description inventory" in which people rank words; "questionnaire" is looser.

### URLs opened

- https://cmr.berkeley.edu/1976/05/18-3-management-and-the-learning-process : four-stage cycle; organizations also develop learning styles.
- https://dspace.mit.edu/bitstream/handle/1721.1/47547/experientiallear00kolb.pdf?sequence=1 : May 1974, WP 705-74; Lewin, sensitivity training and inventory passages found.
- https://ourtlc.commons.gc.cuny.edu/wp-content/blogs.dir/20588/files/2023/01/IMPORTANT-Learning-Styles-and-Learning-Spaces....-Enhancing-Experiential-Learning-in-Higher-Education.pdf : all passages found except "idealized", which was not returned.
- https://sk.sagepub.com/ency/edvol/embed/encyclopedia-of-management-theory/chpt/experiential-learning-theory-learning-styles : preview only; supports the management claim.
- https://core.ac.uk/download/14903828.pdf : all seven passages found; see item 2.
- https://researchers.mq.edu.au/en/publications/kolbs-experiential-learning-model-critique-from-a-modelling-persp/ : graphic syntax errors and proposed guidelines confirmed.
- https://scispace.com/pdf/experiential-learning-a-systematic-review-and-revision-of-3vuy81bkkr.pdf : all four passages found.
- https://doi.org/10.5465/amle.2002.8509336 : refused, not opened.
