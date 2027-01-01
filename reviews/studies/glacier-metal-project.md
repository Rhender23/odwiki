---
id: study:glacier-metal-project
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: 77edbc1f2f39349d
research_hash: ef19578d22a1c637
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 41
claims_failed: 1
---

## Findings

**Must fix (claims, 1 failure)**

1. Under "What the project worked on": "They quote Brown on Glacier: the result had been a dangerous weakening of managers' authority, with no feelings of freedom in return [@du-gay-2016]." The quotation is real (p. 21) and is about Glacier, but the source ties it to Brown's own conduct as chief executive between 1939 and 1947, when Brown followed human relations and group relations ideas. Placed here with no date, it reads as a result of the Glacier project. The ledger row says only "an earlier approach", so the date needs a ledger row too. Replace with: "They report that Brown, as Glacier's chief executive between 1939 and 1947, had followed such ideas. They quote Brown on the result: a dangerous weakening of managers' authority, with no feelings of freedom in return [@du-gay-2016]." Moving the paragraph to "Setting" would make the order clear. Ledger excerpt for the date: "Between 1939 and 1947, as Chief Executive at Glacier, Brown admitted he followed both human relations and group relations orthodoxies" (the tool shortened the end of this sentence).

**Notes (not failures; fix in the same round)**

- "Jaques noticed that manual workers were paid by the hour while supervisors received salaries." The obituary says Jaques "learned how" they were paid, and the Wikipedia article on Jaques says someone at Glacier raised the question. Better: "At Glacier, Jaques learned that manual workers were paid by the hour while supervisors received salaries [@encyclopedia-jaques]."
- "It was among the first major projects" is cited to du Gay, who says "the first major research project". Mant says "one of its first projects in 1948". Add [@mant-2007], which supports the wording used.
- Dates: the sources differ more than the entry says. Wikipedia on Jaques gives 1952 to 1977, Mant gives a 17-year run, and du Gay describes a first study of about two and a half years (1948 to 1950). Optional additions.
- Brown's 1967 abstract also calls the Tavistock contribution "a distinctive and valuable one". The entry reports only the criticism. Optional addition.
- "The sociologist Richard Brown": the article is in *Sociology*, but no ledger row gives the occupation. "Richard Brown" alone is enough.
- Ledger locations: the method passages in Jaques 1982 (invitation, confidentiality, independence, reports) were reported on p. 52, not p. 51.

**Checks**

- Definition: pass. Names the kind of thing, the company, and the leader; not circular.
- Claims: fail, item 1. All 41 rows checked. The excerpts that came through a summarizing tool (Jaques 1982, Kirsner, Mant, du Gay) were each found again in the source. Long ones were returned in part, with the rest paraphrased, and agreed with the entry except for item 1.
- Summary: pass. 53 words; each statement is supported.
- Sources: pass. All eight exist. Kirsner's year, volume, and pages were confirmed in OpenAlex and a PEP-Web search listing; Mant's book and publisher were confirmed in du Gay's reference list.
- Coverage: pass. Each factual sentence traces to a row. `researcher_names` and `setting` are supported.
- Filler: pass.

**Opened.** Pages marked (WebFetch) were read through a summarizing fetch tool, asked for each excerpt; the others were read as direct text.

- https://digitalcommons.wayne.edu/context/csr/article/1006/viewcontent/08_1.1.jaques.pdf (WebFetch, twice)
- https://www.psychoanalysis-and-therapy.com/human_nature/free-associations/kirsnerjaques.html (WebFetch)
- https://www.globalro.org/system/files/documents/Wilfred%2520Brown%2520%2526%2520Elliott%2520Jaques_An%2520Appreciation%2520of%2520Remarkable%2520Partnership_Mant.pdf (WebFetch)
- https://research-api.cbs.dk/ws/files/45073728/paul_du_gay_fear_of_the_formal.pdf (WebFetch, three times)
- https://api.openalex.org/works/doi:10.1177/003803856700100103
- https://www.encyclopedia.com/arts/educational-magazines/jacques-elliott-1917-2003
- https://en.wikipedia.org/wiki/Elliott_Jaques
- https://en.wikipedia.org/wiki/Wilfred_Brown,_Baron_Brown
