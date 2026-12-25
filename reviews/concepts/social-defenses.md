---
id: concept:social-defenses
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: a5d00eb1e856524f
research_hash: 4367c565606299c6
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 30
claims_failed: 1
---

## Findings

All 30 ledger rows were checked. One fails because the cited link does not contain the text.

- **Claims: fail (1 row).** armstrong-2015, "with its roots in both psychoanalysis and socio-technical systems thinking".
  - The entry's link for this source (https://api.openalex.org/works/doi:10.4324/9780429480300) has a two-sentence description without this text.
  - The text is in a different OpenAlex record of the same book, dated 2014: https://api.openalex.org/works/W1597579329.
- **Sources: fail.** Same problem. Point armstrong-2015 to https://api.openalex.org/works/W1597579329, set year 2014, and remove the DOI, which belongs to the other record. Crossref lists David Armstrong and Michael Rustin as editors, so use `editors` and leave `authors` empty. The other eleven sources exist and match their records.
- **Coverage: fail.**
  1. "Social defenses are features of an organization's structure, culture, and ways of working that its members use, largely unconsciously, to protect themselves against anxiety."
     - It has no citation, and no ledger row supports "largely unconsciously" as a general feature. Padavic and colleagues say "unconscious" of one case.
     - Replace with: "Social defenses are features of an organization's structure, culture, and ways of working that its members use, often unconsciously, in the struggle against anxiety [@stokes-2015] [@armstrong-2015]." Add an armstrong-2015 row with the excerpt "the influence of unconscious anxieties on social behaviour, and of their effects in inducing dysfunctional defensive systems in organisations".
  2. "Menzies wrote that such "socially structured defence mechanisms" appear in an organization's "structure, culture and mode of functioning" [@stokes-2015]."
     - This is second-hand and is not described that way. Replace the opening with: "As Jon Stokes reports it, Menzies wrote in 1960 that such ..." and keep the rest.
  3. "In 1995, Jaques argued that "it is badly organised social systems that arouse psychotic anxieties" [@papadopoulos-2015]."
     - Also second-hand. Replace with: "In 1995, as quoted by Nikolaos Papadopoulos, Jaques argued that "it is badly organised social systems that arouse psychotic anxieties" [@papadopoulos-2015]."
- **Definition: pass.** Names the kind (organizational features), level, and use. Not circular. The psychoanalytic origin is covered. The sourcing fault is listed under coverage.
- **Summary: pass.** Under 60 words. Jaques 1955 and Menzies 1960 are confirmed by Long and Lawlor.
- **Filler: pass.** None found.

Notes (not failures):
- "Menzies linked the defenses to members' need..." also rests on Stokes's report. Adding "in Stokes's account" would help.
- payne-review: the page opened shows issue 249 and pages 37-38 but no date, so confirm 2020. Payne also dates Menzies's study to 1959, while Lawlor gives 1960. The research file should record the difference.
- jaques-1955: the Bion excerpt has a scanning error in the source record ("hfe" for "life") and a footnote number. The text is otherwise exact.
- papadopoulos-2015: confirmed as criticism of the theory. Page 37 also says practitioners can "explain why change is resisted, but not how change occurs".

Opened: https://www.crimeandjustice.org.uk//sites/default/files/2025-05/PSJ%20249%20Social%20systems_0.pdf and http://bura.brunel.ac.uk/bitstream/2438/13447/1/FulltextThesis.pdf (both WebFetch) ; https://api.openalex.org/works/W3153605134 ; https://api.openalex.org/works/W1597579329 ; and OpenAlex records for 10.1177/1359104509339545, 10.4324/9780429480300, 10.4324/9780429480300-6, 10.4324/9780429480300-10, 10.4324/9780429480300-15, 10.1002/aps.111, 10.1177/a010558, 10.1177/001872679905200602, 10.1177/0001839219832310
