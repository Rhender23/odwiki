---
id: concept:defensive-routines
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 5b91d54a0f2c171c
research_hash: 98f9a615357d6a7a
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 27
claims_failed: 1
---

## Findings

All 27 ledger rows were checked. One excerpt does not support its claim, and one quotation is not marked as second-hand.

- **Claims: fail (1 row).** argyris-1991, "In Argyris's consulting-firm case, a team met after a project and blamed clients and managers."
  - The excerpt "They didn't think we could help them." is real (p. 7) but does not show the blaming of managers. The article does support the claim: "The team's own managers were unavailable and poorly prepared." (p. 7) and "The professionals kept insisting that the fault lay with others." (p. 8).
  - Use those two sentences as the excerpt. The entry's sentence can stay.
- **Coverage: fail.** Sentence: "Argyris defined them as "any action and policy that individuals and segments of organizations use to avoid embarrassment and threats" [@yang-2025]."
  - Yang and colleagues are quoting Argyris (1993, p. 15), and the entry does not say so.
  - Replace with: "As quoted by Yumei Yang and colleagues, Argyris defined them in 1993 as "any action and policy that individuals and segments of organizations use to avoid embarrassment and threats" [@yang-2025]."
- **Definition: pass.** Names the kind (actions and policies), the level (people and units), and the purpose. Not circular.
- **Summary: pass.** Under 60 words and supported by Yang and Clark.
- **Sources: pass.** All five exist and are described accurately.
- **Filler: pass.** None found.

Ledger excerpts that are paraphrases, not real text. The claims are supported, so they are not counted as failed. Replace them in the same fix:
- yang-2025, p. 974, causes of the threat: "prevents the actors from identifying and reducing the causes of the embarrassment or threat"
- yang-2025, p. 982, psychological safety: "ODRs are negatively and significantly associated with psychological safety"
- yang-2025, p. 982, job satisfaction: "ODRs negatively affect job satisfaction"
- yang-2025, p. 981, silence: "Hence, discriminant validity is confirmed for ODRs at the individual level"
- argyris-1991, the team's own role: "The professionals kept insisting that the fault lay with others." (p. 8)

Notes (not failures):
- yang-2025: the publisher link shows a bot check instead of the article. The published version is openly available at https://findresearcher.sdu.dk/ws/files/320915047/ijpsm-02-2024-0050en.pdf. Use that as the `url`.
- Clark hedges the childhood claim: "It appears that Model I is learned through socialization in childhood." Better: "It appears to be learned in childhood, and society reinforces it."
- The difference from employee silence was confirmed only for the individual-level routines. The entry could say so.
- The Argyris reasoning passages are on p. 9 of the copy opened, not pp. 8-9.

Opened: https://findresearcher.sdu.dk/ws/files/320915047/ijpsm-02-2024-0050en.pdf ; https://scholar.valpo.edu/cgi/viewcontent.cgi?article=1042&context=mssj ; the argyris-1991 PDF at med.uio.no ; the smith-2013 page at infed.org (all WebFetch) ; https://api.openalex.org/works/doi:10.1177/03063070211038922 ; https://api.openalex.org/works/doi:10.1108/IJPSM-02-2024-0050
