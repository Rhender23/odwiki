---
id: method:action-learning
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: cdbd09ce6c10e983
research_hash: 6b6f71b2386027a8
checks: { definition: pass, claims: pass, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 46
claims_failed: 0
---

## Findings

**Failures (fix all; nothing else blocks this entry)**

1. Sources: a second-hand quotation is presented as if read in Revans. Sentence: "Revans called sets the "cutting edge of every action learning programme" [@boak-2022]." The words are from Revans (1998, 10), quoted by Boak; Revans 1998 was not opened. Replace with: "Revans called sets the "cutting edge of every action learning programme," as quoted by Boak [@boak-2022]."
2. Sources: same problem. Sentence: "Revans's stated objective was to make progress on "real problems or opportunities" [@rigg-2012]." This is one item in Rigg and Trehan's list of Revans's objectives. Replace with: "As Rigg and Trehan report it, one of Revans's objectives was to make useful progress on "real problems or opportunities" [@rigg-2012]." ("One of", because the source gives it as item 1 of a list.)

**Checks**

- Claims: 46 of 46 rows checked, 0 failed as facts. The abstract rows (Revans 1982, Brook 2013 and 2020, Boshyk, Hauser, Leonard and Marquardt, Willis, Vince) were read verbatim. Rigg and Trehan and both Boak papers were checked by WebFetch.
- Definition: pass. It names the kind (a method of learning and development), the level (a small group), and the features (real problems, own action, questioning, reflection). Rigg and Trehan confirm that Revans avoided a definition.
- Summary: pass, 54 words, every part supported.
- Coverage: pass. Every factual sentence traces to a ledger row. `originators` and `introduced` are in `fact_sources` and supported.
- Filler: none found.

**Notes (not failures)**

- Ledger excerpt "Wilmott (1994) first coined the term" (boak-2024): WebFetch reported the wording as "was first coined by Wilmott (1994)" and could not find the excerpt as written. The fact is supported. Re-copy the excerpt. Same for "Revans also ran international projects", which was returned as "undertook international projects".
- "seven British local authorities": the abstract says "in the UK". Prefer "seven local authorities in the United Kingdom".
- "It gives steady attention to emotions, politics, and power relations [@boak-2024]" is Hauser and colleagues' description, quoted by Boak. Consider "Boak quotes Hauser and colleagues, who say it gives steady attention to...".
- Rigg and Trehan define Q as "questioning insight". The entry's gloss from Boak is also supported.

**Opened**

- OpenAlex records for DOIs 10.1108/eb051529, 10.1007/978-1-4419-1428-6_824 (record only), 10.1080/14767333.2022.2133376, 10.1080/14767333.2024.2409579, 10.1080/17449359.2013.802646, 10.1080/14767333.2020.1818181, 10.1080/14767333.2025.2564487, 10.1080/14767333.2023.2206994, 10.1080/14767333.2010.488323, 10.1080/1476733042000187592, 10.1080/14767333.2012.722356
- https://livrepository.liverpool.ac.uk/3001206/1/ACTION%20LEARNING.pdf
- https://ray.yorksj.ac.uk/id/eprint/6990/1/Action%20learning%20and%20healthcare%202011%202022.pdf
- https://ray.yorksj.ac.uk/id/eprint/10742/1/Twenty%20years%20of%20action%20learning%20in%20the%20journal%20Action%20Learning%20%20Research%20and%20Practice.pdf
