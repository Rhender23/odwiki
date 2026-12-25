---
id: organization:human-systems-dynamics-institute
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: f63d80941f869e47
research_hash: 79cbab66f68207dc
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 29
claims_failed: 1
---

## Findings

Method: OpenAlex, Wikipedia, archive.org, and ERIC texts were read directly. Other pages were read through a page-summarizing tool that returned the excerpts in short quotations, not the whole page.


**Failures**

1. Claims (Houchin and MacLean). Entry: "Not all researchers accept that organizations naturally behave this way [@houchin-maclean-2005]." "This way" refers to self-organization in the sentence before it. The abstract does not deny self-organization: "in social systems, equilibrium-seeking behaviour is the norm; such systems can self-organize into hierarchy." What it questions is that organizations are "naturally complex adaptive systems producing novel forms of order." Replace the sentence with: "Some research questions how far complexity theory fits organizations [@houchin-maclean-2005]." Then replace "They proposed that in social systems, behavior that seeks equilibrium is the norm" with: "They proposed that in social systems, behavior that seeks equilibrium is the norm, and that such systems can organize themselves into a hierarchy." Add the second half to the ledger with the excerpt "such systems can self-organize into hierarchy".
2. Coverage (Lehmann). Entry: "Researchers outside the Institute have used the framework as well." No ledger row or opened source says Lehmann is outside the Institute, and one author is not "researchers". Lehmann's university page does not mention the Institute either way. Replace with: "The framework has also been applied to public policy [@lehmann-2021]." Correct the same statement in the research file ("Outside the Institute, Kai Lehmann used...").
3. Coverage (scope of the critique). Entry: "Their study addressed complexity theory in general, not the Institute [@houchin-maclean-2005]." There is no ledger row, and only the abstract was read. Replace with: "The abstract of their study does not mention the Institute or the CDE Model [@houchin-maclean-2005]." Add a ledger row, or cut the sentence.

**Checks**

- Definition: pass. It names the kind of thing (an organization) and what it does; the next sentence explains human systems dynamics.
- Claims: all 29 rows were checked and every excerpt was found. One fails as used in the entry (item 1).
- Summary: pass. Under 60 words; the 2003 founding, certification, and purpose are supported.
- Sources: pass. All eight exist with matching authors, titles, and years. `consulted` values match the research file.
- Filler: pass.

**Notes (not failures)**

- The certification and events page is a stored copy with May to August 2024 dates. "Lists free monthly online workshops" could say "In 2024, its page of offerings listed".
- OpenAlex gives D. MacLean's first name as Donald.

**Opened**

- https://hsdinstitute.org/about-hsd-institute/our-story.html
- https://www.hsdinstitute.org/take-action.html
- https://www.degruyterbrill.com/document/doi/10.1515/9780804785402/html
- https://en.wikipedia.org/wiki/Glenda_Eoyang
- https://api.openalex.org/works/doi:10.1063/1.4756214
- https://api.openalex.org/works/doi:10.1002/yd.70022
- https://api.openalex.org/works/doi:10.1590/s0102-8529.2019430200006
- https://api.openalex.org/works/doi:10.1111/j.1467-8551.2005.00427.x
- https://iri.usp.br/en/about/people/faculty-members/iri-faculty-members/kai-enno-lehmann-en (reviewer's check)
