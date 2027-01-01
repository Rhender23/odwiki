---
id: person:robert-kegan
round: 4
verdict: pass
reviewed: 2027-01-01
reviewer_model: claude-opus-5-6
entry_hash: bdef3c2eb67df612
research_hash: 7313b4d8a60fce9f
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 40
claims_failed: 0
---

## Findings

Round 4. The one failure from the previous round, a missing ledger row for the ladder of inference sentence, is fixed. All 40 rows were checked again this round rather than carried forward.

- **Claims: pass.** 40 of 40 rows, 0 failed. New row: the Wikipedia section on *How the Way We Talk* and *Immunity to Change* reads "Kegan and Lahey also borrow and incorporate some frameworks and methods from other thinkers, including", and the list that follows names "Chris Argyris's ladder of inference". This supports the entry's sentence. Every other Wikipedia excerpt was matched against the article text. The Harvard rows (title, degree, publications and years) and the two Kjellström rows were confirmed through WebFetch; the Harvard page was a stored copy dated December 6, 2026. The Helsing and Richards-Green excerpts were matched against the abstracts in OpenAlex, because the publishers' sites could not be reached.
- **Definition: pass.** Names the person, birth year, nationality, field, and subject of study, all supported by the Wikipedia lead and the Harvard page.
- **Summary: pass.** Under 60 words. Birth year, Harvard teaching, the theory, and the work with Lahey are all supported.
- **Sources: pass.** All five exist. Year, volume, issue, and authors of the three articles match OpenAlex. `consulted` matches the research file for each.
- **Coverage: pass.** Every body sentence traces to a ledger row, now including the ladder of inference sentence. `born`, `roles`, and `known_for` are listed in `fact_sources`; the `related` link to Chris Argyris is supported by the new row.
- **Filler: pass.** Assessments are attributed. No praise or padding found.

Notes (not failures):

- The new row's excerpt stops before the words "Chris Argyris's ladder of inference". The article does name it in the same sentence; a longer excerpt would show that.
- Integral Review's own page titles the Kjellström article "Adult Developmental Exercises". The entry and OpenAlex have "Adult Development Exercises". An editor should check the PDF's title page.
- "Kjellström found" could read as an empirical result. The article is a critical analysis, so "argued" would be more exact.
- The alias "Bob Kegan" has no ledger row.

Opened this round: https://en.wikipedia.org/wiki/Robert_Kegan; https://www.gse.harvard.edu/directory/faculty/robert-kegan (WebFetch); https://integral-review.org/?p=751 (WebFetch); OpenAlex records for 10.17763/haer.78.3.888l759g1qm54660, 10.24083/apjhm.v18i2.2583, and the Kjellström article.
