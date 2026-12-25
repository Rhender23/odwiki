---
id: person:wilfred-bion
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 8fc3de721904e587
research_hash: 0b4b71e22053db43
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 42
claims_failed: 1
---

## Findings

**Failures**

1. Claims, last ledger row: "Bion's best-known book on groups is Experiences in Groups (1961)." The dictionary says only "His other most important publications are Experiences in Groups (1961), Four Servants (1977) and Attention and Interpretation (1970)." It does not say "best-known". Reword the claim to: "The dictionary lists Experiences in Groups (1961) among Bion's most important publications."
2. Coverage: "They are collected in *Experiences in Groups* (1961) [@talamo-dictionary]." The dictionary does not say the 1943 to 1952 theories are collected in that book. Replace with: "*Experiences in Groups* (1961) is listed among Bion's most important publications [@talamo-dictionary]." Also correct "collected in Experiences in Groups" in the research file's Contributions section.
3. Coverage: "In a 1943 paper they distinguished two meanings of group therapy [@bion-rickman-1943]." No ledger row dates this paper, and the cited source is a 2014 reprint. The date is right. Add a ledger row and a source for the original: W. R. Bion and John Rickman, "Intra-Group Tensions in Therapy: Their Study as the Task of the Group", The Lancet, volume 242, issue 6274, pages 678-682, November 1943, DOI 10.1016/S0140-6736(00)88231-8, `consulted: catalog-record` (confirmed in Crossref and OpenAlex). Cite it for the year. Otherwise change "In a 1943 paper" to "In a joint paper".

**Checks**

- Claims: 42 of 42 rows checked, 1 failed (item 1). The dictionary entry and all abstracts were read verbatim; the two British Psychoanalytical Society pages by WebFetch.
- Definition: pass. It names the kind of person and what the group work drew on (Bion 1948 abstract).
- Summary: pass, 46 words, all supported.
- Sources: pass. All exist and match their records. "Chris Mawson 2012" appears at the foot of the Society page.
- Frontmatter: birth, death, roles and `known_for` are supported and listed in `fact_sources`.
- Filler: none found.

**Notes (not failures)**

- Accounts differ on 1950. The dictionary says Bion "qualified as an associate member" that year; the Society page says full member. Suggested wording: "Bion became a full member of the British Psychoanalytical Society in 1950 by the Society's account [@mawson-bpas]; another account says associate member [@talamo-dictionary]."
- "Talamo dates the best-known group theories": give the full name, Parthenope Bion Talamo, at first mention.
- "Bion's name became well known there": "there" is unclear. Suggested: "Harrison also notes that Bion's name became well known, while Harold Bridger's was largely ignored in the United Kingdom [@harrison-2018]."
- "inspired a generation of postwar group therapists": the page adds "especially among the Tavistock Clinic circles". Worth including.

**Opened**

- https://www.encyclopedia.com/psychology/dictionaries-thesauruses-pictures-and-press-releases/bion-wilfred-ruprecht-1897-1979
- https://psychoanalysis.org.uk/wilfred-bion
- https://psychoanalysis.org.uk/who-we-are/100-years-of-history/wilfred-bion-and-john-rickman-devise-what-later-becomes-known-first
- OpenAlex records for DOIs 10.1177/001872674800100303, 10.4324/9780429327506-6, 10.4324/9780429327506-15, 10.1177/0533316418803442, 10.1111/1468-5922.13117, 10.4324/9780429477072-9, 10.4324/9780429473852-35, 10.4324/9780429478079-2, 10.1080/135943298398718, 10.1177/0533316418791117
- OpenAlex search result for Hafsi 2007 (abstract)
- Crossref record for 10.1016/S0140-6736(00)88231-8
