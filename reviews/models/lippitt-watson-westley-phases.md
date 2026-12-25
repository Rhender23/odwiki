---
id: model:lippitt-watson-westley-phases
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: c0c9a7fcf9fa3b56
research_hash: a427ef918523a33f
checks: { definition: pass, claims: pass, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 31
claims_failed: 0
---

## Findings

**Main problem.** The entry and research file say chapter 6 of the 1958 book "was not reached in the Internet Archive text, which cuts off earlier". That is wrong. The cited archive.org file is complete (about 620,000 characters) and contains chapter 6 and the authors' own seven phases. Read it with `python3 -I /tmp/tools/get.py '<the entry's archive.org URL>' 'five general phases|The seven phases of planned change'`. The phases are listed on p. 123 (chapter 5) and on p. 130 (chapter 6).

**Failures**

1. Summary: "Later textbooks describe seven steps, more detailed than Lewin's three." This credits the seven to later textbooks. The authors wrote it themselves: "The seven phases of planned change which we have identified" (p. 123) and "a total of seven phases in all" (p. 130). Replace with: "It has seven phases, expanding Lewin's three."
2. Sources, gap: "The authors' own names for the phases" is not a gap, and its note is false. Remove it and fill it with item 3.
3. Coverage, "The phases": the section gives only StatPearls's paraphrase and never says that the authors identified seven phases. Lead with the primary source. Suggested wording: "The authors said they expanded Lewin's three phases [@lippitt-watson-westley-1958]. They proposed five general phases and split the third into three, making seven [@lippitt-watson-westley-1958]." Then list, each cited to the book and paraphrased from pp. 123 and 130:
   1. A need for change develops, sometimes prompted by the change agent.
   2. The helping relationship is established and defined.
   3. The change problem is identified and clarified.
   4. Alternatives are examined and goals or intentions are set.
   5. Change efforts are attempted.
   6. Change is generalized and stabilized.
   7. The helping relationship ends or is redefined.

   Cut the StatPearls list, or reduce it to one sentence: "StatPearls gives a similar seven-phase list for health care [@barrow-statpearls]."
4. Coverage, "Sonia Udod and Joan Wagner also describe it as a seven-step process...": "also" implies the same list. Theirs is different: diagnose the problem; assess motivation and capacity; assess the change agent's motivation and resources; set objectives and strategies; define the change agent's role; maintain the change; end the helping relationship. Replace with: "Sonia Udod and Joan Wagner also describe a seven-step process that expands [[model:lewins-change-model|Lewin's change model]], but their steps differ from the authors' own [@udod-wagner-2018] [@lippitt-watson-westley-1958]."
5. Coverage, "Limitations and critiques": the linearity criticism stands without the authors' own caveat, so the reader is misled about the model. Add: "The authors themselves did not claim that all planned change moves through the phases in order [@lippitt-watson-westley-1958]. They wrote that most change probably moves in cycles, and that more than one phase can go on at once [@lippitt-watson-westley-1958]." (p. 130)

Add ledger rows for items 1 to 5. Verbatim excerpts (OCR errors corrected; re-copy from the file): "we have expanded Lewin's three phases and propose below a list of five general phases of change process"; "a total of seven phases in all"; "We do not suggest that all planned change necessarily progresses in an orderly sequential way through each of these stages of change"; "Most change processes probably proceed by a kind of cyclic motion". Correct the research sections that say chapter 6 was not reached (source note, Open questions, Development over time, Components).

**Checks**

- Claims: 31 of 31 rows checked, 0 failed. The book, Spencer and Cullen, Cummings and Wells were read verbatim; StatPearls and Udod and Wagner by WebFetch.
- Definition: pass. The 1958 book supports the sequence of phases, the outside change agent and the client system.
- Sources: all six exist and are described accurately, apart from the gap note above.
- Filler: none found.

**Notes (not failures)**

- "Later development": Spencer and Cullen describe the Lippitt and Lippitt (1975) model but do not say it derives from the 1958 one. Prefer "Lippitt and Lippitt set out a consulting model in 1975" over "a consulting version".
- "published the work behind it in": the model itself is in the book. Prefer "published it in".
- `originators` lists only Lippitt. The body names all three authors. That is acceptable if Watson and Westley have no entries.

**Opened**

- https://archive.org/stream/in.ernet.dli.2015.132936/2015.132936.The-Dynamics-Of-Planned-Change_djvu.txt
- https://archive.org/stream/DTIC_ADA064486/DTIC_ADA064486_djvu.txt (same report as the DTIC PDF, which refused direct reading)
- https://www.ncbi.nlm.nih.gov/books/NBK459380/
- https://pressbooks.pub/leadershipandinfluencingchangeinnursing/chapter/chapter-9-common-change-theories-and-application-to-different-nursing-situations/
- OpenAlex record for DOI 10.1177/0018726715577707, and OpenAlex record W2536705783 (abstract of the Wells thesis)
