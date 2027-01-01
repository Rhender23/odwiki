---
id: person:glenda-eoyang
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: 4a998c0159704bb1
research_hash: 3de68fbd4afb14f7
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 35
claims_failed: 1
---

## Findings

**Verdict: fail.** Three small fixes.

### Failures

1. **Claims: what the year 2001 dates.** Entry: "The 2001 doctoral research, *Conditions for Self-Organizing in Human Systems*, asked what made some human systems organize quickly and as expected". Ledger: "The doctoral research is dated 2001". The Institute's page has 2001 in one place only: "received her doctorate in human systems dynamics from The Union Institute and University in 2001." It dates the degree and gives no date for the research. Replace with: "The Institute reports a doctorate in human systems dynamics from The Union Institute and University in 2001 [@hsdi-dissertation]." and "The doctoral research, *Conditions for Self-Organizing in Human Systems*, asked what made some human systems organize quickly and as expected [@hsdi-dissertation]." Correct the ledger row to match.
2. **Coverage: statement about what a source does not cover.** Entry: "Their study addresses complexity theory in general, not Eoyang's model [@houchin-maclean-2005]." There is no ledger row, and only the abstract was read, so nobody has seen whether the article mentions Eoyang. Replace with: "The abstract does not mention Eoyang's model [@houchin-maclean-2005]." and add a ledger row, or cut the sentence.
3. **Coverage: alias.** `aliases` includes "Glenda Holladay Eoyang". The research file marks it unverified, no ledger row supports it, and the Wikipedia text does not contain it. Cut it.

### Checks

- Definition: pass. The opening says who the subject is and what human systems dynamics applies to.
- Claims: 35 of 35 rows checked, 1 failed. Twelve rows were matched against the real text of Wikipedia and the OpenAlex abstracts. The Mennin excerpt was read in the OpenAlex abstract. The School of System Change and "our story" excerpts were confirmed string by string through WebFetch. The other pages were checked through WebFetch's short quotations.
- Summary: pass. 49 words; 2003 and the three conditions are supported. "American" rests on a Wikipedia category only.
- Sources: pass. All exist and match their records.
- Coverage: fail, items 2 and 3.
- Filler: pass.

### Notes (not failures)

- The ledger excerpt "three conditions that influence self-organizing in all human systems" came back on re-reading as "three conditions that influence the self-organizing processes of all human systems". The meaning is the same; correct the excerpt.
- `hsdi-dissertation` has `year: 2001`, which is the degree year, not the page's date.
- `eoyang-1996` is listed in `sources` but not cited in the entry. Its page would not open; the affiliation was confirmed in the Crossref record.
- "After a four-year study of a public-sector organization" is in the abstract but not in a ledger row. Add one.

### Opened

- https://schoolofsystemchange.org/people/glenda-h-eoyang
- https://hsdinstitute.org/about-hsd-institute/our-story.html
- https://hsdinstitute.org/resources/conditions-for-self-organizing-in-human-systems.html (redirected to a failing page on the first try, opened on the second)
- https://soif.global/speakers/glenda-eoyang/
- https://gov.wiley.com/WileyCDA/WileyTitle/productCd-078795330X.html
- https://en.wikipedia.org/wiki/Glenda_Eoyang
- OpenAlex records for 10.1063/1.4756214, 10.15694/mep.2019.000226.1, 10.1590/s0102-8529.2019430200006, 10.1111/j.1467-8551.2005.00427.x
- https://api.crossref.org/works/10.1145/223500.223509 (record only)
