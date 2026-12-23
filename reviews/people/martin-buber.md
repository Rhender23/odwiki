---
id: person:martin-buber
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 5124563033f53e40
research_hash: 4f5226a4ba1a1c77
checks: { definition: pass, claims: fail, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 21
claims_failed: 2
---

## Findings

Six problems.

### Failures

1. **Summary (overstated OD link).** "Writing on Dialogic Organization Development often associates dialogic theory with Buber." One article was read. Hills says "Dialogic theory is often associated with Martin Buber" and cites Kent and Taylor (1998). "Often" describes dialogic theory in general, not writing on Dialogic OD.
   Replace with: "A 2023 article on Dialogic Organization Development says that dialogic theory is often associated with Buber."
2. **Claims (same error in the body).** "Dialogic theory is often associated with Buber in writing on [[concept:dialogic-od|Dialogic Organization Development]]".
   Replace with: "In an article on [[concept:dialogic-od|Dialogic Organization Development]], Vanessa Hills notes that dialogic theory is often associated with Buber [@hills-2023]."
   Ledger: change the claim to "Hills, in an article on Dialogic Organization Development, says dialogic theory is often associated with Buber." and the excerpt to "Dialogic theory is often associated with Martin Buber". Add to the `hills-2023` note: "Hills cites Kent and Taylor (1998) for the point."
3. **Claims (wrong attribution).** "Kenneth Cissna and Rob Anderson argue that Rogers developed a position that mutuality, and so dialogue, is possible between people in unequal roles, in moments of meeting". The abstract gives the position to both: "Buber and Rogers, in their informal theoretical collaboration, theorize that mutuality–and, by extension, dialogue–is possible in role-unequal relationships". It calls this "the coherent Buber-Rogers position".
   Replace with: "Kenneth Cissna and Rob Anderson argue that a shared Buber-Rogers position emerged from the exchange: mutuality, and so dialogue, is possible between people in unequal roles, in moments of meeting [@cissna-anderson-1998]."
   Ledger: change the claim to "Cissna and Anderson argue that Buber and Rogers together theorize that mutuality and dialogue are possible in role-unequal relationships."; excerpt "Buber and Rogers, in their informal theoretical collaboration, theorize that mutuality–and, by extension, dialogue–is possible in role-unequal relationships"; read abstract.
4. **Sources (buber-1970 described wrongly).** The entry lists a 1970 Scribner's book, but what was read is the Wikiquote page. That page names Walter Kaufmann as translator and gives no edition, publisher, or 1970 date.
   Replace the source with: id `wikiquote-i-and-thou`, type web, authors [Wikiquote contributors], year 2026, title "I and Thou", publisher Wikimedia Foundation, same URL, consulted excerpt. Update the citations and ledger rows to that id. In `sources_read` set tier tertiary and note: "Buber's words quoted second-hand on Wikiquote, in Walter Kaufmann's translation, with page numbers; the book was not opened."
5. **Sources (second-hand quotation not recorded).** The Rosenzweig quotation comes from a letter to Buber (*Briefe und Tagebücher*, 824-5) quoted in the Stanford article. The `sep-buber` note does not say so.
   Add to the note: "Rosenzweig's letter to Buber is quoted second-hand from this article; the Levinas view is the article's summary."
   Entry: replace the sentence with: "In a letter to Buber, quoted in the *Stanford Encyclopedia of Philosophy*, Franz Rosenzweig objected to the treatment of I-It: "you give the I-Thou a cripple for an opponent" [@sep-buber]."
6. **Coverage (no citation or ledger row).** "Buber wrote of two "basic words," I-You and I-It."
   Replace with: "Buber wrote of two "basic words," I-You and I-It [@wikiquote-i-and-thou]."
   Ledger row: claim "Buber wrote of the basic words I-You and I-It."; source wikiquote-i-and-thou; location "p. 54"; excerpt "the I of the basic word I-You and the I of the basic word I-It"; read excerpt.

### Checks

- Claims: all 21 rows checked; 2 failed (Hills and Cissna and Anderson).
- Definition: "a philosopher born in Vienna" is supported by the Stanford article. Pass.
- Summary: under 60 words, but see problem 1. Fail.
- Sources: all exist; see problems 4 and 5. Fail.
- Coverage: one sentence has no row (problem 6); the rest trace to rows. Fail.
- Filler: none; no banned phrases. Pass.

### Notes (not failures)

- The body uses both "I-You" (Kaufmann's translation) and "I-Thou" (the Stanford article) without saying they are the same term.
- Thompson studied eight team leaders in one call center. Giving that size would keep the finding in proportion.
- `hills-2023` lacks its pages, 282-299.
- The dissertation and the 1896 to 1899 studies are correct. The Stanford article adds Leipzig, Berlin, and Zurich.

### Sources opened

- https://plato.stanford.edu/entries/buber/: by Zachary Braiterman, revised May 12, 2026; life facts, I-It and I-Thou, Rosenzweig, Levinas, and the April 18, 1957 dialogue.
- https://en.wikiquote.org/wiki/I_and_Thou: passages for pp. 53 and 54, "as translated by Walter Kaufmann"; no edition named.
- https://api.openalex.org/works/doi:10.1111/j.1468-2885.1998.tb00211.x: bibliographic details and abstract.
- https://openjournals.ljmu.ac.uk/ejqrp/article/view/2811: title, details, and abstract with "a culture of humanity in organisations".
- https://b-m-institute.com/wp-content/uploads/2024/01/Hills-A-Conceptual-Model-for-Remote-Dialogic-OD.pdf: one sentence on Buber, citing Kent and Taylor (1998).
