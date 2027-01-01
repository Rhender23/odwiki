---
id: person:melanie-klein
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: b7aad5c0a6134a62
research_hash: faeef30db04c0fe2
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 43
claims_failed: 5
---

## Findings

**Failures**

1. **Wrong text behind `bion-1948` (2 ledger rows; also `sources`).** Entry: "In a 1948 paper, Bion set out to apply newer psychoanalysis, above all Klein's, to the group" and "Bion argued that adults in groups may fall back on mental mechanisms that Klein had described in early infancy." The abstract OpenAlex attaches to the 1948 *Human Relations* paper (W2106899579) is not shown by the publisher, whose page has no abstract. Its opening sentences ("Using his psychoanalytic experience Freud ... attempted to illuminate some of the obscurities revealed by Le Bon, McDougall ...") are also the opening of a different paper in the PubMed-derived OpenAlex record W2407732566: W. R. Bion, "Group dynamics: a review," 1952, volume 33, issue 2, pages 235-247 (PMID 14917468). Two papers cannot both open this way, and nothing on the 1948 publisher page supports the 1948 attribution. Fix: replace source `bion-1948` with the 1952 record. Replace the first sentence with "In a 1952 paper, Bion set out to apply newer psychoanalysis, above all Klein's, to the group [@bion-1952]." Cut the second sentence: the 1952 record stops before the passage on regression. Change the citation in the opening paragraph to `bion-1952` as well.
2. **Title of the last book (2 ledger rows).** Entry: "*Narrative of a Child Psycho-Analysis*, published after Klein's death in 1961." Two of the entry's own sources, Rosenfeld's list of works and Donaldson, give the title as *Narrative of a Child Analysis*; only the Women in World History article has "Psycho-Analysis." The sentence also reads as if Klein died in 1961. Replace with: "Other books include *The Psycho-Analysis of Children* (1932) [@wwh-klein] and *Narrative of a Child Analysis*, published in 1961, after Klein's death [@rosenfeld-klein]."
3. **Age at engagement (1 ledger row).** Entry: "A plan to study medicine was given up after Klein became engaged at 17." Rosenfeld says 17, but the cited Women in World History article says "at the age of 19, she became engaged to Arthur Klein." The entry hides the conflict. Replace with: "Klein gave up a plan to study medicine after becoming engaged [@rosenfeld-klein] [@wwh-klein]."

**Checks**

- Definition: pass. Names the kind of thing (psychoanalyst), place of birth, and subject of the work.
- Claims: all 43 excerpts were matched against saved source text and found. Five rows fail for the reasons above.
- Summary: pass. Under 60 words; each statement is supported. Its Bion statement holds with the 1952 source.
- Sources: fail, for `bion-1948` only. The other records exist and match.
- Coverage: fail, because the two Bion sentences and the opening Bion citation lose their support.
- Filler: pass.

**Notes (not failures)**

- "The result was three training groups": Wikipedia's lead supports a three-way division, but its body describes two parallel courses, and Rosenfeld and Donaldson describe two training streams. Safer: "They led to a three-way division of training among the Kleinians, the Anna Freudians, and a Middle group."
- The year 2018 on the three Encyclopedia.com sources is the page's update date, not the original publication year.

**Opened:** https://www.encyclopedia.com/people/medicine/psychology-and-psychiatry-biographies/melanie-klein ; https://www.encyclopedia.com/psychology/dictionaries-thesauruses-pictures-and-press-releases/bion-wilfred-ruprecht-1897-1979 ; https://en.wikipedia.org/wiki/Controversial_discussions ; https://api.openalex.org/works/doi:10.4324/9780429473661-9 ; https://api.openalex.org/works/W2106899579 ; https://api.openalex.org/works/W2407732566 ; https://api.openalex.org/works/W3153605134 ; https://api.openalex.org/works/doi:10.1002/aps.111 ; https://api.openalex.org/works/doi:10.1177/a010558 ; https://journals.sagepub.com/doi/10.1177/001872674800100303
