---
id: person:elliott-jaques
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 177601eec82de773
research_hash: d81721db0ad7ad5f
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 37
claims_failed: 3
---

## Findings

Required fixes:

1. **Claims (ledger row on Wilfred Brown).** The excerpt "Glacier's Chairman and CEO who had been trying for years through the war to develop his company" was not found in Kirsner on two readings. The page reads "whose Chairman and CEO, Wilfred Brown, had been trying for years through the war to develop his company". Replace the excerpt with that wording. The claim itself is true.
2. **Coverage.** "Its chairman and chief executive, Wilfred Brown, had long wanted to develop the company into a first-class institution" goes beyond the ledger, which has nothing on "first-class institution". Kirsner does use "first class institution". Add that to the row's claim and excerpt, or cut the sentence to "Its chairman and chief executive was Wilfred Brown [@kirsner-jaques]."
3. **Claims (cognitive states).** "People reach different states of cognitive functioning, marked by the time horizons they can handle rather than by age" is stated as fact. The abstract says "The author postulates". Replace with: "Jaques proposed that people reach different states of cognitive functioning, marked by the time horizons they can handle rather than by age [@jaques-1986]."
4. **Claims (maturation).** "Not everyone matures along the same track" is stated as fact. The abstract says "hypothesizing that everyone does not mature along the same track". Replace with: "Jaques also hypothesized that not everyone matures along the same track [@jaques-1986]."

Checks:

- **Definition: pass.** "Canadian-born psychoanalyst and researcher of work and organization" is supported by the encyclopedia.com notice and Wikipedia.
- **Claims: fail.** All 37 rows were checked and three failed (items 1, 3, and 4). The other 34 were found in the opened sources and support the entry.
- **Summary: pass.** 49 words, all supported.
- **Sources: pass.** All eight exist, and `consulted` matches the research file. OpenAlex confirms 2004 and pages 179-204 for Kirsner.
- **Coverage: fail.** See item 2. All other sentences and the frontmatter facts trace to the ledger.
- **Filler: pass.** The one favorable judgment is attributed to Kirsner.

Notes (not failures):

- The Assessment section gives only Kirsner's praise. The encyclopedia.com notice, already cited, says the pay theory was adopted at only a few factories and that some experts called it elitist. A sentence on this would balance the section. Add a ledger row if used.
- `encyclopedia-jaques` lists "Contemporary Authors" as the author. That is the title of the reference work. 2026 is an access year, not a publication year.
- `montero-2020` lacks a `container`. Crossref gives *Psychoanalysis of Aging and Maturity*.
- Several ledger `location` labels for Wikipedia ("War service", "Brunel", "Later career") are not headings on the page. The text is under "Biography".
- Wikipedia says 1946 for the Tavistock Institute founding. The published entry organization:tavistock-institute says 1947.

Opened: https://en.wikipedia.org/wiki/Elliott_Jaques ; https://www.encyclopedia.com/arts/educational-magazines/jacques-elliott-1917-2003 ; https://www.psychoanalysis-and-therapy.com/human_nature/free-associations/kirsnerjaques.html (WebFetch, two readings); OpenAlex records (with abstracts) for 10.2307/41165656, 10.1177/002188638602200402, 10.1177/001872679504800401, 10.1177/001872679504800402, 10.4324/9781003081883-1, and an OpenAlex search for the Kirsner article.
