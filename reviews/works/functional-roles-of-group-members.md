---
id: work:functional-roles-of-group-members
round: 1
verdict: fail
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: db3e53ebc2591222
research_hash: 5e86f01732b9278d
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 31
claims_failed: 2
---

## Findings

**Verdict: fail.** The facts are mostly right, but the entry presents second-hand accounts of the article as if the article had been read, and one source is given the wrong tier.

### Failures

1. **Claims: second-hand quotation presented as direct.** Entry: "The article placed the work of building and keeping a group-centered way of working mainly with members. In its words, those functions "are primarily member roles" [@zwaagstra-1997]. Leadership functions, in the same passage, can be defined as..." The words were read only in Zwaagstra's 1997 paper. Replace the first two sentences with: "A passage from the article, quoted by Lynn Zwaagstra, says that the functions of building and maintaining group-centered activity "are primarily member roles" [@zwaagstra-1997]." The leadership sentence can stay if it follows this directly.
2. **Claims: "at" for "by".** Entry: "The scheme was created at the First National Training Laboratory in Group Development in 1947 [@libretexts-2019]." The source says: "It was created by the First National Training Laboratory in Group Development in 1947." Replace with: "A later textbook says the scheme was created by the First National Training Laboratory in Group Development in 1947 [@libretexts-2019]." Keep the existing link markup. Correct the ledger row.
3. **Coverage: unattributed second-hand content.** These sentences state what the article says, but rest on later accounts. Name the account in each:
   - "The authors proposed a list of what they called "functional roles" and divided it into three categories" → "In Charles Pavitt's account, the authors proposed a list of what they called "functional roles" and divided it into three categories [@pavitt-1998]."
   - "It was a system for observing and coding roles as they could help a group make progress" → "Cassandra Book and Kathleen Galvin describe it as a system for observing and coding roles as they could help a group make progress [@book-galvin-1975]. The role names below follow their list [@book-galvin-1975]."
   - "The authors warned against simply suppressing such behavior" → "A later textbook says the authors cautioned against outright suppression of these roles [@libretexts-2019]."
   - "The authors also said that members should not limit the range of roles they can play" → "Pavitt reports that the authors also said members should not limit the range of roles they can play [@pavitt-1998]."
   - "Their list grew out of what they had observed in groups" → "Pavitt writes that their list grew out of what they had observed in groups [@pavitt-1998]."
4. **Sources: tier of `mudrack-farrell-1995`.** It is marked `tier: primary`. `docs/workflow/researcher.md` defines primary as "the originating work". For this entry that is the 1948 article. Mudrack and Farrell is a later test by other authors, so it is `secondary` here. The note in the research file is honest, but the label is what meets the gate's rule of one primary source. Change it to `secondary`. The entry will then need a real primary source: the 1948 article, its 2007 reprint, or another text by Benne or Sheats about the scheme, actually opened. If none can be opened, the entry waits, or the owner decides on an exception. Do not relabel another source to fill the slot.

### Checks

- Definition: pass. It says what the work is, who wrote it, and what it classifies.
- Claims: 31 of 31 rows checked, 2 failed (items 1 and 2). The Zwaagstra, Book and Galvin, and Heinimäki PDFs and the Mudrack abstract were read as real text. Schuman, LibreTexts, and Pavitt were checked through WebFetch's short quotations.
- Summary: pass. 45 words. The three purposes and the 1947 origin match the secondary accounts.
- Sources: fail, item 4. Crossref confirms volume 4, issue 2, pages 41-49, 1948, and both authors' names.
- Coverage: fail, item 3.
- Filler: pass.

### Notes (not failures)

- In Zwaagstra's scanned text the quotation is broken by a page footer: "are primarily ... member roles." The reading "are primarily member roles" is the sensible one.
- The Book and Galvin excerpt on individual roles reads "solyingindtvidual problems" in the scan; the ledger has "solving indtvidual". Same meaning.
- Schuman says Benne and Sheats were instrumental in founding the laboratory. The published entry on the 1947 laboratory names Bradford, Lippitt, and Benne. Consider "Sandor Schuman writes that" before that sentence.
- The preview page for the 2007 reprint shows none of the article's own text, as the research file says.

### Opened

- https://www.proquest.com/docview/205820135
- https://socialsci.libretexts.org/Bookshelves/Communication/Introduction_to_Communication/Organizational_Communication_-_Theory_Research_and_Practice/08%3A_Teams_in_the_Workplace/8.05%3A_Group_Communication_Roles
- https://www.uky.edu/~drlane/teams/pavitt/ch8.htm (first 100,000 characters, which hold every excerpt)
- https://files.eric.ed.gov/fulltext/ED113773.pdf
- https://files.eric.ed.gov/fulltext/ED417056.pdf
- https://files.eric.ed.gov/fulltext/EJ1252753.pdf
- OpenAlex record for 10.1177/1046496495264005
- https://api.crossref.org/works/10.1111/j.1540-4560.1948.tb01783.x (record only)
