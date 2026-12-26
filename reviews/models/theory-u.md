---
id: model:theory-u
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: "claude-opus-5-6"
entry_hash: d45f5e3f0c967400
research_hash: 396eda078c7c5717
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 50
claims_failed: 8
---

## Findings

**Failures**

1. **Sources.** `lantu-2018` lists three authors. The OpenAlex record lists four: Donald Crestofel Lantu, Henndy Ginting, M. Yorga Permana, and Dany Muhammad Athory Ramdlany. Add the fourth author.
2. **Coverage.** "An independent test was less positive." The abstract says "We constructed a training program": the authors tested a program they built, and no ledger row says the test was independent. Replace with: "One published test was less positive."
3. **Gap contradicted by a source.** The gap "Date of Friedrich Glasl's earlier U procedure" has a note saying Wikipedia gives no date. The article read does: "Glasl published the method in Dutch (1975), German (1975, 1994) and English (1997)." Remove the gap, add a ledger row with that excerpt, and change the sentence to: "Glasl's U procedure, first published in 1975, moved from a diagnosis of the present organization to plans for the future, across three subsystem levels and seven stages [@wikipedia-theory-u]."
4. **Claims: eight ledger excerpts are paraphrases presented as source text.** The entry's statements are supported, but the quoted words are not in the source. Replace each excerpt:
   - u-school lineages: use "Action research and organizational learning in the tradition of Peter Senge, Ed Schein, Donald Schoen, Chris Argyris, and Kurt Lewin"; also "Design Thinking in the tradition of Tim Brown and Dave Kelly" and "Mindfulness, cognition science and phenomenology in the tradition of Francisco Varela".
   - Kühl, eight phases: the paper walks through the phases one by one over pp. 1-2; use "In the final phase, called \"performing\", innovations are to be shaped through a change in day-to-day practices." (The entry does not use this row; it can also be cut.)
   - Kühl, community ideology: use "conflicts of interest between those involved will be reduced or even eliminated completely" (p. 9). In the entry, change "suggests that conflicts disappear" to "suggests that conflicts of interest shrink or disappear".
   - Kühl, society-wide change: use "The illusion that such extensive changes can be made may be produced through short-term community experiences" (p. 6).
   - Kühl, resemblance: use "one still sees how similar it is to the PCSAM phase model, the Plan-Do-Check-Act cycle, and Kurt Lewin's" (p. 12).
   - Kühl, loose links: use "players link solutions and problems only loosely, sometimes even noncommittally" (p. 12).
   - Health network: use "factor 4 cost savings have been realized".
   - Daimler: use "have reported personal behavioral changes (such as better listening skills and a greater capacity to deal with pressure)".

**Passed**

- Definition: names the kind (model), levels, and the U-shaped sequence; not circular. The word origin of presencing and the earlier Glasl procedure are covered.
- Summary: under 60 words, supported, "presencing" explained.
- Filler: none found.
- Claims: all 50 rows checked. Rows from Wikipedia and OpenAlex abstracts were matched verbatim against the page text; the other rows were read through WebFetch, which quotes through a small model.

**Notes (not failures)**

- Kühl says well received "in several areas of" the systemically oriented OD scene; adding "parts of" would be closer.

**Opened:** https://en.wikipedia.org/wiki/Theory_U ; OpenAlex records W2175188177, 10.1080/14697017.2020.1744884, 10.5281/zenodo.1317411, 10.1007/s40926-018-0087-0 ; the executive summary PDF (csasupervisors copy) ; https://bkconnection.com/books/3254/download_excerpt ; https://u-school.org/theory-u ; the Kühl working paper PDF ; https://link.springer.com/article/10.1007/s40926-018-0087-0
