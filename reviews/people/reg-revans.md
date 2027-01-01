---
id: person:reg-revans
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: "claude-opus-5-6"
entry_hash: ce825c0cbc457fff
research_hash: 75e1d8978a2f08ef
checks: { definition: pass, claims: fail, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 34
claims_failed: 2
---

## Findings

**Failures**

1. Claims (salford, Belgian project). The ledger excerpt "headed the Inter-University Project, which aimed to boost the country's economic productivity" was not found on the page in two fetches. The page reads "headed up the Inter-University Project" and then "This aimed to boost the productivity of the country's economy." The entry's sentence is supported and needs no change. Replace the ledger excerpt with the page's words.
2. Claims (salford, donation). The ledger excerpt "Revans himself donated the flip charts, personal papers and books" was not found. The page reads "Revans donated these flip charts, along with personal papers and books" and "to the University's former Revans Centre for Action Learning and Research in 1994." The entry's sentence is supported. Replace the ledger excerpt.
3. Summary. "in which small groups learn by working on real problems and questioning one another" has no ledger row: no row says the groups are small or that members question one another. Replace with: "in which managers learn with and from each other by working on real problems". (Or add ledger rows from a source that says it; the published action learning entry cites Rigg 2012 and Boak 2022, which would need opening.)
4. Coverage. "The historian Cheryl Brook argues": nothing opened calls Brook a historian; the article record lists Portsmouth University Business School. Replace with "Cheryl Brook argues".

**Make these in the same round (not failures)**

- "In the 1960s, Revans launched the Hospital Internal Communications Project": the abstract says it "was the brainchild of" Revans. Replace with: "The Hospital Internal Communications Project of the 1960s was Revans's idea".
- The role "Director of Education, National Coal Board" is supported by Archives Hub ("From the National Coal Board, Revans moved into academia"), but no ledger row names the Board. Add one.
- Leonard and Marquardt: the same abstract reviews 21 studies and reports that they support gains in leadership skills. Quoting only the lack of rigor is one-sided. Suggested addition: "The 21 studies they reviewed did support gains in leadership skills."

**Verified**

- Claims: all 34 rows compared with opened sources; 32 found.
- Dates: Wikipedia gives May 14, 1907, and January 8, 2003, in the lead, infobox, and text, citing Olympedia for the death. Archives Hub independently says 1907 and January 2003; Salford, Brook, and Boshyk give 1907 to 2003. The exact days rest on Wikipedia alone, and the entry cites it.
- Definition: says who Revans was and what the work was; not circular.
- Sources: the six article records match OpenAlex; consulted levels match the research file.
- Filler: none. No "best known" wording.

**Opened:** https://en.wikipedia.org/wiki/Reg_Revans ; https://archiveshub.ac.uk/search/archives/d19cc0a7-68cc-3e8f-a006-7778da4b1d17 ; https://www.salford.ac.uk/library/archives-and-special-collections/salford-digital-archives/about-the-revans-collection-for-action-learning (both through a summarizing fetch with short quotes); OpenAlex abstracts for 10.1108/eb051529, 10.1080/14767333.2025.2564487, 10.1080/17449359.2013.802646, 10.1080/14767333.2020.1818181, 10.1080/1476733042000187592, 10.1080/14767333.2010.488323, 10.1080/14767333.2012.722356.
