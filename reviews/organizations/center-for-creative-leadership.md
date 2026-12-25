---
id: organization:center-for-creative-leadership
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 0fd047a7bcd44370
research_hash: f1ddef3a81e205b5
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 22
claims_failed: 1
---

## Findings

All 22 ledger rows were checked. One row leaves out a co-founder of the foundation, and one source has the wrong title.

- **Claims: fail (1 row).** moore-2006, "The Smith Richardson Foundation was started in 1935 by the North Carolina businessman H. Smith Richardson." The excerpt stops mid-sentence. The source says "started in 1935 by North Carolinia businessman H. Smith Richardson and his wife, Grace Jones Richardson."
  - Entry sentence: "H. Smith Richardson, a North Carolina businessman, started the Smith Richardson Foundation in 1935 [@moore-2006]." Replace with: "H. Smith Richardson, a North Carolina businessman, and Grace Jones Richardson, his wife, started the Smith Richardson Foundation in 1935 [@moore-2006]."
  - Ledger: name both founders in the claim and extend the excerpt to the end of the sentence. The History and People sections of the research file have the same omission.
- **Sources: fail.** sohp-ccl has `title: "Davis Benefaction"`. That is only a link in the page's project list, to a different project. The page's own heading is "Center for Creative Leadership", under the page title "SOHP Projects".
  - Set `title: "Center for Creative Leadership"`.
  - The page itself has no date. 1999 is the year the oral history was completed, not a publication year.
- **Definition: pass.** Says what it is (a nonprofit organization) and what it does. Not circular.
- **Summary: pass.** 47 words. The founding, the place, and the 70-20-10 parts are all supported.
- **Coverage: pass.** Every sentence traces to a ledger row. The claims to have pioneered 360 feedback and produced the 70-20-10 rule are given as the Center's own.
- **Filler: pass.** None found.

Notes (not failures):
- gurvis-2016: the "four decades" passage was read on p. 4, not p. 3. Check the page.
- ccl-702010: the page also says the Center extended its U.S.-based findings to a global audience, with research in India, China, and Singapore. Fairer wording: "The Center notes that the original findings were rooted in corporations based in the United States and says it later extended them to other countries [@ccl-702010]." This would need a ledger row.
- johnson-2018 is volume 29, issue 4, pp. 383-402. clardy-2018 is volume 17, issue 2, pp. 153-178 (OpenAlex). Add them.

Opened (WebFetch): https://ccl.org/about-us ; https://www.ibiblio.org/sohp/projects/other/ccl.html ; https://ncpedia.org/node/3431 ; https://www.ccl.org/articles/leading-effectively-articles/70-20-10-rule/ ; the gurvis-2016 PDF at www.ccl.org
Opened (direct): OpenAlex records for 10.1002/hrdq.21330 and 10.1177/1534484318759399
