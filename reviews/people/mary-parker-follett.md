---
id: person:mary-parker-follett
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: d32bac41a236a7b6
research_hash: 99379be0f7f55c48
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 42
claims_failed: 3
---

## Findings

**Failures**

1. Claims, wrong book: "After *The New State*, Follett consulted with business leaders to resolve labor disputes [@brown-2021]." On p. 429, "the book" in Brown's "after the book's publication" is *Creative Experience* (1924), named in the sentence before. Replace with: "After *Creative Experience* (1924), Follett consulted with business leaders to resolve labor disputes [@brown-2021]." Correct the ledger row too.
2. Claims, qualifier dropped: "Matthew Brown writes that academic philosophers have left Follett out of their canon and underrated the work [@brown-2021]." Brown (p. 425) says Follett, "until recently, has been absent from the canon and underappreciated by academic philosophers". Replace with: "Matthew Brown writes that, until recently, Follett was absent from the philosophical canon and underappreciated by academic philosophers [@brown-2021]." Add "until recently" to the ledger claim and excerpt.
3. Claims, changed meaning: "The concern includes the ability of elites to subvert the will of the people [@witt-2017]." Witt says "the propensity for elites to subvert the will of the demos". Replace "ability" with "tendency": "The concern includes the tendency of elites to subvert the will of the people [@witt-2017]."
4. Sources, misdescribed: "A biographical project at Virginia Commonwealth University credits Follett with..." The page credits its text to the Mary Parker Follett Foundation, an advocate; the university library only hosts it. Replace with: "A biography supplied by the Mary Parker Follett Foundation, hosted by Virginia Commonwealth University Libraries, credits Follett with..."

**Checks**

- Claims: 42 of 42 rows checked, 3 failed (items 1 to 3). The Norris entry and *The New State* were read verbatim; Brown, Witt and the VCU page by WebFetch.
- Definition: pass. Philosopher, social-settlement worker and theorist of organization and management are in Brown's abstract.
- Summary: pass, 43 words, supported by the ledger.
- Coverage: pass. Every factual sentence has a ledger row (rows 1 to 3 above need correcting). Birth, death and roles are in `fact_sources` and supported.
- Filler: none found.

**Notes (not failures, but fix in the same round)**

- First book: Norris dates *The Speaker of the House of Representatives* to 1896; the VCU page says 1909. The style guide asks for differences to be stated. Suggested: "A first book, *The Speaker of the House of Representatives*, is dated 1896 by one account [@norris-wwh] and 1909 by another [@vcu-follett]."
- New York lectures: Norris gives 1925-33 in the headnote and "between 1925 and 1932" in the article. Suggested: "From 1925 into the early 1930s, Follett lectured at annual conferences...".
- "*The New State* (1918) argued ... [@follett-1918] [@vcu-follett]": the VCU page supports the year, not the argument. Move that citation to follow "(1918)".
- "*Creative Experience* (1924) continued the theme": no source says "continued the theme". Suggested: "*Creative Experience* (1924) [@vcu-follett] called for cooperating experience, meaning cooperating activity, as quoted by Brown [@brown-2021]."
- The law of the situation comes from Follett's "The Giving of Orders", quoted by Brown. Suggested opening: "As quoted by Brown, Follett advised uniting...".
- "M. Witt" is Matthew Witt. Use the full name in the source and the body.

**Opened**

- https://www.encyclopedia.com/women/encyclopedias-almanacs-transcripts-and-maps/follett-mary-parker-1868-1933
- https://socialwelfare.library.vcu.edu/people/follett-mary-parker/
- https://archive.org/stream/newstategrouporg00folluoft/newstategrouporg00folluoft_djvu.txt (another copy of the same book; all six quoted passages found)
- https://www.cambridge.org/core/services/aop-cambridge-core/content/view/8AB3699CCEDF7B99EC6BE3F6F241C600/S0887536721000155a.pdf/mary-parker-follett-as-integrative-public-philosopher.pdf
- https://laverne.edu/academy/wp-content/uploads/sites/7/2019/02/witt-Parallax-Views-on-a-Prophet-Properly-Understood.pdf
- OpenAlex record for DOI 10.1017/hyp.2021.15
