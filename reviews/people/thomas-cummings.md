---
id: person:thomas-cummings
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 48df03a5d57fbb80
research_hash: cf7e57a54ecb97f6
checks: { definition: pass, claims: fail, summary: fail, sources: pass, coverage: fail, filler: pass }
claims_checked: 27
claims_failed: 2
---

## Findings

### Problems to fix

1. **Summary: "Cummings's work brings together Organization Development, the design of work, and sociotechnical systems thinking."** The Adler abstract speaks of "his long-standing engagement with socio-technical systems and organization design" and their synthesis with traditional OD. It says organization design, not the design of work. Replace with: "Cummings's work brings together Organization Development, organization design, and sociotechnical systems."
2. **"Cummings has also worked on the design of systems that span several organizations, called transorganizational design [@adler-2017]."** The abstract names "his work on transorganizational design and on the strategy process" and gives no definition. Neither does the 1983 record page. Replace with: "Cummings has also worked on transorganizational design [@adler-2017]."
   The next sentence says "such systems". Replace it with: "In 1983 Cummings, Larry Greiner, and Judith Blumenthal described transorganizational systems as an innovative and increasingly frequent response to organizational decline [@cummings-1983]."
3. **Frontmatter: `known_for: [concept:autonomous-work-groups]`, sourced to cummings-1978.** An abstract of Cummings's own article shows authorship, not what Cummings is known for. Adler says Cummings is best known for the textbook and does not mention work groups. Set `known_for: []` and remove `known_for` from `fact_sources`. Keep the concept in `related`.

### Leads settled

- Lead 1 (organization design): upheld, item 1. Lead 2 (transorganizational): upheld, item 2. Lead 3 (`known_for`): upheld, item 3.
- Lead 4 (implementation): cleared. The abstract says the article presents theoretical bases and implementation strategies.
- Lead 5 (2007 award and Handbook): cleared. The USC profile says "in 2007 received a Book of the Year Award from the Academy of Human Resource Management" and names the *Handbook of Organization Development*.

### Checks

- Definition: pass. It gives the post, school and best-known work.
- Claims: all 27 rows checked against opened pages, and every row is supported. Two entry statements fail (items 1 and 2).
- Summary: 41 words; fails on item 1.
- Sources: pass. All six exist, with titles, authors and years matching.
- Coverage: fails on items 1 to 3.
- Filler: pass. No stock phrases.
- Living person: only professional facts are used.

### Notes (not failures)

- The USC profile spells the textbook "Organizational Development and Change". The entry uses Adler's "Organization Development and Change", which is right.
- The Sage biography is undated and gives lower book and article counts than USC, so it is older. "Has served as" is the right wording for the posts drawn from it.
- The definition paragraph stays close to Cummings's wording ("strategies, design components, and processes"; "human development, democratic principles, and open inquiry"). Consider rewording.
- "Four areas of OD practice": the chapter says "changes aimed at" these four. "Four targets of OD change" would be closer.

### URLs opened

- https://www.marshall.usc.edu/personnel/thomas-gerald-cummings : title, expertise, books, presidency and 2007 award found.
- https://www.sagepub.com/explore-our-content/authors/thomas-gerald-cummings-527172 : degrees, Case Western Reserve, department chair, Leadership Institute, journal, division and Western Academy posts found.
- https://link.springer.com/referenceworkentry/10.1007/978-3-319-52878-6_103 : all five Adler passages found.
- https://fenix.iseg.ulisboa.pt/downloadFile/844558074133907/SW%20-%20Paper%201%20-%20Thomas%20Cummings%202004%20-%20Organizational%20Development.pdf : definition, process, values and four areas found; "transorganizational" not found.
- https://scilit.com/publications/daa220ff43261f2a425cd22e375c58a0 : abstract of the 1978 article; all three sentences found (the DOI leads to JSTOR).
- https://ceo.usc.edu/?p=6028 : 1983 summary sentence and three authors found.
