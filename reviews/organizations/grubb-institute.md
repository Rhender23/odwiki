---
id: organization:grubb-institute
round: 2
verdict: pass
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: 358d6750c661eff4
research_hash: a896fd79387d642e
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 23
claims_failed: 0
---

## Findings

Method: OpenAlex, Crossref, archive.org, and ERIC texts were read directly. Other pages were read through a page-summarizing tool that quotes short passages or confirms an exact phrase, and some of its answers came from stored copies.

All round 1 failures are fixed.

- **Claims: pass.** 23 rows. 17 unchanged rows carry forward. Six were re-read:
  - Charity Commission page (three rows): "Removed charity", "IN LIQUIDATION", number 313460, and "31 October 2013".
  - Role analysis (new row): "Organisational Role Analysis, which is now the Institute's way of working experientially in a one-to-one setting" is word for word, followed by "with those who head up working systems."
  - The chapter says Reed founded the institute in 1969.
  - Irvine's abstract: "group relations conferences sponsored by The Grubb Institute of Behavioural Studies", with Menzies Lyth's influence on new kinds of events.
- **Coverage: pass.** The opening now rests on the archive description, Irvine's abstract, and the role analysis row.
- **Summary: pass.** 49 words. Conferences and consultancy are both supported.
- **Sources: pass.** Crossref gives Bruce Irvine as the author. The added pages (107-134 and 57-70) and the book title Systems Psychodynamics match Crossref.
- **Definition: pass.** It names a British institute, its origin, and its two main kinds of work.
- **Filler: pass.** None found in the changed sentences.

Notes (not failures):
- The one-to-one work was with people who lead working systems. Closer wording: "worked one-to-one with people who lead organizations on their roles".
- The first ledger row would be better supported by the charity's name and number than by "Removed charity".

Opened this round:
- https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/313460/charity-overview
- the reframing-2018 page at www.academia.edu (asked twice; characters 0 to 100,000 of 107,970)
- https://api.openalex.org/works/doi:10.1111/j.1752-0118.2010.01170.x and the Crossref record
- https://api.crossref.org/works/10.4324/9781003434276-8
- https://api.crossref.org/works/10.4324/9780429484254-4
