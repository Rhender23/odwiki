---
id: model:tpc-framework
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 8e037e294232bf3e
research_hash: aa61eca45a9476e5
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 21
claims_failed: 4
---

## Findings

Round 1. **The Origins section misdates Tichy's article and book to 1981, one study result is misdescribed, and two source records are wrong.**

### Failures

1. **Claims (dates; two rows).** "Tichy ... moved to the University of Michigan in 1981. In an article that year, Tichy wrote ... The same year Tichy published *Managing Strategic Change* with Wiley". As written, both works date to 1981. Both are from 1983 (OpenAlex; Rossman's reference list).
   - Entry: "In a 1983 article, Tichy wrote that organizations faced major, discontinuous change that made strategic management harder and more complex [@tichy-1983]. Also in 1983, Tichy published *Managing Strategic Change* with Wiley [@rossman-1985]."
2. **Claims and coverage (Clement).** "Clement's other two expectations, linking managers' own attitudes and reported behavior to how others rated them, were not supported by the survey data". Only the second hypothesis concerns ratings by others. The first links senior managers' attitudes to their own self-reported behavior.
   - Entry: "Clement's other two expectations were not supported by the survey data: that senior managers' attitudes would be reflected in their self-reported behavior, and that this reported behavior would lead department heads to see them as effective [@clement-1997]."
   - Ledger claim: "Clement's first hypothesis (attitudes reflected in self-reported behavior) and second (self-reported behavior linked to department heads' ratings) were not confirmed by survey data."
   - The research file's Debates section has the same slip.
3. **Claims and sources (the Birmingham guide).** The cited pages name no author, title, year, or institution. The record's title, "Change approaches and management tools", is only a section heading, and 2026 is not its date. The guide appears to be *An adult social care compendium of approaches and tools for organisational change* by Jon Glasby, Robin Miller, Deborah Davidson, and Timothy Freeman (University of Birmingham, Health Services Management Centre, 2015). The university's portal lists that report. Page 4 of the flip-book calls itself a compendium for managers in adult social care, on approaches and tools for change. The match is an inference from title, subject, and host; no page opened states it.
   - Source record: `authors: [Jon Glasby, Robin Miller, Deborah Davidson, Timothy Freeman]`, `year: 2015`, that title, and `publisher: Health Services Management Centre, University of Birmingham`. Say in the research note how the guide was identified and cite the portal page.
   - Entry, first mention: "A University of Birmingham guide for managers in adult social care puts the working rule this way: ..."
   - The open system sentence is on page 117, but the record links only to page 118. Add a record for https://www.download.bham.ac.uk/socsci/hsmc/hsmc-flip-book/files/basic-html/page117.html and cite it for "The same guide describes the framework as an open system model of change management".
4. **Sources (Rossman).** The report has three authors. Use `authors: [Gretchen B. Rossman, H. Dickson Corbett, William A. Firestone]`.

### Checks

- **Claims: fail.** All 21 rows were checked. Four fail: the 1983 article and 1983 book as dated in the entry, Clement's first two hypotheses, and the open system row, whose cited page does not contain it.
- **Coverage: fail.** The Clement sentence goes beyond its row and source. Every other factual sentence has a row.
- **Definition: pass.** Names a way of analyzing, its object (an organization facing strategic change), and the three systems. Not circular.
- **Summary: pass.** Under 60 words, plain, supported.
- **Sources: fail.** See 3 and 4. The other records match OpenAlex or the page.
- **Filler: pass.** None found.

### Notes (not failures)

- "School cultures" under Cases and outcomes is not a use of the framework. The report only lists Tichy among authors on how leaders shape culture. Suggest cutting that paragraph.
- The guide says the approach was first meant for use by an external OD consultant. That would suit "Using it" and needs a ledger row.
- The text in the Walter record is the book's table of contents, not the reviewer's words. The entry uses it only for contents.

### Opened this round

- OpenAlex records and abstracts: 10.1108/eb038990, 10.2307/2392704, 10.4324/9780429457173-2, and Clement 1997
- https://en.wikipedia.org/wiki/Noel_Tichy (read directly)
- https://files.eric.ed.gov/fulltext/ED263109.pdf (read directly)
- Birmingham flip-book pages 4, 9, 117, and 118 (WebFetch, short quotations)
- https://research.birmingham.ac.uk/portal/en/publications/an-adult-social-care-compendium-of-approaches-and-tools-for-organisational-change(94271937-0fd2-44b6-8dcc-160df33d5ba6).html (WebFetch)
- https://njl-admin.nihr.ac.uk/document/download/2008652 (WebFetch, partly read; a different review, by Iles and Sutherland, ruled out as the guide)
