---
id: organization:grubb-institute
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: f0cec2fe04446710
research_hash: 245ad81342c2db15
checks: { definition: pass, claims: fail, summary: fail, sources: fail, coverage: fail, filler: pass }
claims_checked: 22
claims_failed: 1
---

## Findings

All 22 ledger rows were checked. The history is well supported. The opening sentence and the summary say something no ledger row covers, one author is wrong, and one excerpt does not show its claim.

- **Coverage: fail.** Sentence: "The Grubb Institute of Behavioural Studies was a British institute that grew from a Christian foundation and worked on group behaviour and roles in working life [@tna-grubb]." The National Archives page says the trust "worked at issues of faith, life and education in people's working lives". It does not mention group behaviour or roles, and no ledger row does so for the institute as a whole.
  - Replace with: "The Grubb Institute of Behavioural Studies was a British institute that grew from a Christian foundation [@tna-grubb]. It sponsored conferences on group relations [@kish-irvine-2010] and worked one-to-one with people on their roles in organizations [@reframing-2018]."
  - Add a ledger row for the last part. The chapter says: "Organisational Role Analysis, which is now the Institute's way of working experientially in a one-to-one setting". It goes on to say this is with people who lead working systems. Copy the rest of that sentence from the chapter and keep the entry wording within it.
- **Summary: fail.** Sentence: "The Grubb Institute was a British institute that applied the study of group behaviour to people's roles at work." Same problem.
  - Replace with: "The Grubb Institute was a British institute that sponsored conferences on group relations, the study of how groups behave, and did consultancy work." Kish-irvine-2010 and harle-2015 support this. The rest of the summary can stay.
- **Sources: fail.** kish-irvine-2010 gives the author as B. J. Kish Irvine. Crossref and OpenAlex both give Bruce Irvine.
  - Set `authors: [Bruce Irvine]`. Correct the name in the research file too.
- **Claims: fail (1 row).** charity-313460, "The Charity Commission lists the charity as removed and in liquidation." The excerpt, "Removed charity", does not show liquidation. The page does say it, as a separate label: "IN LIQUIDATION".
  - Use the excerpt "IN LIQUIDATION" for this row. The entry's sentence can stay.
- **Definition: pass.** Says what kind of thing it is. The wording problem is counted under coverage.
- **Filler: pass.** None found.

Notes (not failures):
- "Bruce Reed is credited with founding the institute in 1969 [@reframing-2018]." Reed co-wrote that chapter, and the National Archives describes 1969 as a change of name. Clearer: "A chapter that Bruce Reed co-wrote says Reed founded the institute in 1969 [@reframing-2018]."
- The first ledger row (a British registered charity) also rests on "Removed charity". The charity name and number (313460) on the same page would show it better.
- lawlor-2023 is missing its book: `container: Systems Psychodynamics`, `publisher: Routledge`, `pages: 57-70` (Crossref). reframing-2018 is pp. 107-134.
- The academia.edu copy was read up to character 100,000 of 107,970. All eight excerpts were found in that part.

Opened (WebFetch): the reframing-2018 page at www.academia.edu ; https://beta.nationalarchives.gov.uk/catalogue/id/e41bb29c-f85c-4b63-bea4-3cd45c065480 ; https://susannawesleyfoundation.org/?p=515 ; https://www.ijtarp.org/article/download/20799/13771 ; https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/313460/charity-overview
Opened (direct): OpenAlex records for 10.4324/9781003434276-8, 10.1111/j.1752-0118.2010.01170.x, and 10.53841/bpsecp.2000.17.1.51 ; Crossref records for 10.4324/9781003434276-8, 10.4324/9780429484254-4, 10.29044/v4i1p122, and 10.1111/j.1752-0118.2010.01170.x
