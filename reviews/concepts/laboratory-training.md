---
id: concept:laboratory-training
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 08403a75a48fc3ec
research_hash: 3e6bc3cf7e4dcc9f
checks: { definition: pass, claims: fail, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 25
claims_failed: 3
---

## Findings

**Verdict: fail, 5 problems.** All 25 ledger rows were checked against their sources. Three rows fail as used in the entry.

### Problems to fix

1. **Definition credited to nobody, taken second-hand (claims, coverage, ledger row 1).** Entry: "Laboratory training, also called laboratory education, is a set of training courses that combine traditional methods with T-group or sensitivity training [@champion-1973]." Champion takes this definition of laboratory education from Bradford, Gibb, and Benne (1964), as footnote 2 on p. 2 states. Keep the sentence and change the next one to: "This definition comes from Bradford, Gibb, and [[person:kenneth-benne|Benne]] (1964), as quoted in a 1973 report by Joel Champion [@champion-1973]." Then: "The traditional methods it names include lectures, group problem-solving sessions, and role playing [@champion-1973]."
2. **Second-hand report not attributed (claims, coverage, ledger rows 24 and 25).** Entry: "A T-group is a relatively unstructured group in which people take part as learners [@woodruff-1969]. One aim is greater awareness of emotional reactions in oneself and in others [@woodruff-1969]." Both passages are quoted by Woodruff from Bradford, Gibb, and Benne (their p. 2, and pp. 16-17). The second is listed as a goal of laboratory training. Replace with: "George Woodruff's 1969 thesis quotes Bradford, Gibb, and Benne, who define a T-group as a relatively unstructured group in which people take part as learners [@woodruff-1969]. One goal they list for laboratory training is greater awareness of emotional reactions in oneself and in others [@woodruff-1969]."
3. **List described wrongly (coverage; ledger row 6 needs its context).** Entry: "Harrison described a range of designs, from lectures, case studies, and role playing to group-oriented and person-oriented T-groups [@harrison-1967]." Harrison offers this list as an example of how training methods might be ordered by depth of personal involvement. It is not a list of laboratory designs. Replace with: "As an example, Harrison ordered training methods by depth of personal involvement, from lectures, case studies, and role playing to group-oriented and person-oriented T-groups [@harrison-1967]." Ledger row to add: claim "Harrison's list orders methods by depth of personal involvement", source harrison-1967, location "training-process dimensions", excerpt "depth of personal involvement".
4. **Summary overstates (summary).** "is often called sensitivity training". Harrison says the training is known by this name, and no opened source says how often. Replace the last sentence with: "It has been used in organization development and is also called sensitivity training."
5. **No ledger row for a summary fact (coverage).** Summary: "It grew from a 1946 workshop". NTL's page supports it: the discovery came at a 1946 workshop in New Britain, Connecticut, led by Kurt Lewin. The body only says "a discovery in 1946", then "The staff", with no antecedent. Replace the first two sentences of Origins with: "The NTL Institute traces itself to a 1946 workshop in New Britain, Connecticut, led by [[person:kurt-lewin|Kurt Lewin]] [@ntl-legacy]. The workshop staff resolved to carry on the participant-centered laboratory learning the following summer [@ntl-legacy]." Ledger row to add: claim "The 1946 discovery came at a workshop in New Britain, Connecticut, led by Lewin", source ntl-legacy, location "1946 section", excerpt "NTL grew out of a seminal discovery in 1946". The fixer should copy the workshop sentence from the page as the excerpt.

### Checks

- Definition: passes the five tests; it names a set of courses, their contents, and their use for people and organizations. The attribution is the only fault (problem 1). The origin of the word laboratory is recorded as a gap.
- Claims: the other 22 rows were found and support the text. Dunnette and Campbell and House are correctly credited through Champion, and Bennis through Harrison.
- Summary: 46 words; fails on problems 4 and 5.
- Sources: all seven exist, and authors, titles, and years match what was opened.
- Coverage: fails on problems 1, 2, 3, and 5.
- Filler: no stock phrases and no back-office talk.

### Notes (not failures)

- Batista ties the phrase to a period: "often applied to T-groups and similar experiential programs during this era". Suggested: "was often applied in that era to T-groups and similar experiential programs, Ed Batista writes".
- "Studying the method is hard" has no citation. It could be merged into the Harrison sentence. Harrison's reason is that sensitivity training is meant for volunteers, so forced assignment would change the training itself.
- House's phrase is "differentially effective"; "uneven in effect" is an acceptable paraphrase. "Major reviews" could be "earlier reviews".
- Blake's article is dated March 1995. NTL's page shows a last-modified date of May 12, 2025, not a publication date. Harrison's paper is No. 1 in the series Explorations. Odiorne's article is from October 1963.
- "No agenda, but it did have an assigned leader" is close to Blake's wording. Suggested: "Each group had an assigned leader but no agenda."

### Sources opened

- https://apps.dtic.mil/sti/pdfs/AD0759156.pdf : pp. 2 and 9; all five phrases found, with footnotes naming Bradford, Gibb, and Benne (1964), Dunnette and Campbell (1968), and House (1967).
- https://www.ntl.org/?p=56141 : 1946 and 1947 sections; read twice; three rows supported.
- https://assets.td.org/m/31cd46fe48636e7a/original/Memories-of-HRD.pdf : pp. 22-28; all three phrases found.
- https://files.eric.ed.gov/fulltext/ED014015.pdf : all five phrases found, with contexts given above.
- https://assets.td.org/m/2e163c8e360bfda/original/The-Trouble-With-Sensitivity-Training.pdf : all four phrases found.
- https://core.ac.uk/download/225164611.pdf : first 100,000 of 110,443 characters; both phrases found as quotations from Bradford, Gibb, and Benne.
- https://edbatista.com/2018/06/a-brief-history-of-t-groups.html : phrase found.
