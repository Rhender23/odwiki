---
id: concept:action-science
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: a70a4a04e2d58afb
research_hash: 976c96571393b99c
checks: { definition: pass, claims: fail, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 28
claims_failed: 1
---

## Findings

Method: OpenAlex, Wikipedia, archive.org, and ERIC texts were read directly. Other pages were read through a page-summarizing tool that returned the excerpts in short quotations, not the whole page.


**Failures**

1. Claims (misattributed quotation). Entry: "Coghlan calls it an inquiry into how people design and carry out action toward one another [@coghlan-1994]." The words are not Coghlan's. On p. 122 they stand in a block quotation introduced by "He provides the following definition:" and closed with "(Argyris, Putnam & Smith, p. 4)". Replace with: "A definition by Argyris, Putnam, and Smith, quoted by Coghlan, calls it an inquiry into how people design and carry out action toward one another [@coghlan-1994]." Correct the ledger row and the "Definitions compared" section of the research file the same way.
2. Summary. "In Organization Development, it builds on action research and is often compared with it." No ledger row or source read says it is often compared with action research. Replace with: "It grew out of action research and has been used to study change in organizations."
3. Coverage. "The approach has been applied to organizational change [@coghlan-1994] and to the study of negotiation [@moffitt-peppet-2004]." Neither half has a ledger row. The sources do support both, so keep the sentence and add two rows. Coghlan, p. 119: the author studied "how that organisation managed its planned change over a twenty year period" through action science. Moffitt and Peppet: the article title, "Action Science and Negotiation".

**Checks**

- Definition: pass. It names the kind (a form of action research), who does it, and what sets it apart (testing the theories that guide action). The origin of the name is covered through Torbert, with a gap for the date.
- Claims: all 28 rows were checked. 27 hold; one is misattributed (item 1).
- Sources: pass. All eight exist and are described accurately.
- Filler: pass.

**Notes (not failures)**

- "Coghlan also stresses that it is concerned with producing hard data": the text says "equally concerned with the production of hard data", in Coghlan's own prose while presenting Argyris's view. "Says" is safer than "stresses".
- Smith adds that the two-pole models are useful for teaching. Adding that would make the critique fairer.
- The encyclopedia excerpt has a comma: "theory of action approach, developed by". The Moffitt footnote is in capitals. Correct both excerpts.
- The Moffitt and Peppet article starts at p. 649; add the page.

**Opened**

- https://api.openalex.org/works/doi:10.1177/002188638301900204
- https://api.openalex.org/works/doi:10.1108/02683949510093849
- https://api.openalex.org/works/doi:10.5465/ambpp.2014.14467symposium
- https://api.openalex.org/works/doi:10.3280/rip2009-003003
- https://mural.maynoothuniversity.ie/id/eprint/21568/ (the PDF cited in the entry; asked twice)
- https://methods.sagepub.com/ency/edvol/embed/encyclopedia-of-action-research/chpt/action-science
- https://scholarship.law.marquette.edu/cgi/viewcontent.cgi?article=1185&context=mulr
- https://infed.org/mobi/?p=396
