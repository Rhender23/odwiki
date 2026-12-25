---
id: concept:od-values
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: 919f65ee4f55862b
research_hash: 95b9eb595d4f5e1c
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 19
claims_failed: 5
---

## Findings

Checked all 19 ledger rows; 5 failed. Round 1 complete. Garrow and Gutknecht were read through WebFetch as quoted fragments; Bowers was read as raw text.

### Failures

1. **Claims: wrong subject.** "Douglas Gutknecht, writing in 1984, called OD's value orientation humanistic, holistic, and multi-disciplinary [@gutknecht-1984]." On p. 95 "Its value orientation" refers to clinical sociology, not OD, and Gutknecht is reporting Glass (1979). Cut the sentence and its ledger row. Begin the next sentence: "Douglas Gutknecht, writing in 1984, saw a surviving commitment to the belief that workplaces can function democratically [@gutknecht-1984]." To keep the opening definition supported, add a ledger row: gutknecht-1984, p. 98, claim "Gutknecht says many OD consultants ignore humanistic and democratic values", excerpt "they ignore humanistic and democratic values".
2. **Claims: scope dropped.** "The normative values named included decentralized power, just reward systems, and democratic decision making [@gutknecht-1984]." On p. 97 these are changes sought under one approach, called a "minority view" with a citation to Burke (1982). Replace with: "Under what Gutknecht, citing Burke, called a minority view, consultants press for decentralized power, just reward systems, and democratic decision making [@gutknecht-1984]." Reword the ledger claim and extend its excerpt with "In the latter, minority view (Burke 1982:111-12)" and "consultants bargain for open, humanistic, organization-wide changes:".
3. **Claims: not what the source says.** "A view that puts the organization's needs first, Gutknecht wrote, can be criticized as one-dimensional and elitist [@gutknecht-1984]." On p. 98 the view is one that promotes "behavioral interventions and values conducive to management control and worker subordination". Replace with: "A view that favors management control and worker subordination, Gutknecht wrote, can be criticized as one-dimensional and elitist [@gutknecht-1984]." Reword the ledger claim and add that excerpt.
4. **Claims: context lost.** "In a 1970 University of Michigan report, Bowers wrote of holding a set of humanistic values [@bowers-1970]." The ledger says Bowers and colleagues adhere to them. The passage says that if measures such as satisfaction and morale reflect how effective society is, "it is because we adhere to a set of humanistic values and define society's 'work' at least in part in these terms". It is not a statement about a group of colleagues. Replace with: "In a 1970 University of Michigan report, Bowers wrote that measures such as satisfaction and morale may reflect how well society works, if society is judged by humanistic values [@bowers-1970]." Reword the ledger claim to match.
5. **Claims: second-hand, not disclosed.** "David Bowers, writing in 1970, also linked [[method:t-groups|T-groups]] with developing democratic personal values [@bowers-1970]." Bowers is summarizing Bradford and others, and a second work by Dunnette and a coauthor: "These sources state that this type of training has four general purposes". Replace with: "David Bowers, summarizing earlier writers in 1970, listed developing democratic personal values among the purposes of [[method:t-groups|T-groups]] [@bowers-1970]." Reword the ledger claim to match.

### Verified

- Definition: names a kind (beliefs), an object, and a level (the field). Not circular; not defined by results. "Humanistic" is supported by Garrow and "democratic" by Gutknecht (pp. 95, 98).
- Claims: all 4 Garrow rows, with no other author cited for the five values and Porras and Bradford correctly disclosed; Gutknecht on democratic workplaces (p. 95) and "whatever works for management" (p. 98); Bowers on penultimate criteria, on what an organization exists to do, and on change agents who confuse democratic with permissive; all 5 rows from the 1992 and 1994 abstracts.
- Summary: under 60 words; its statements are supported by Garrow and Gutknecht.
- Coverage: each factual sentence traces to a ledger row, apart from the note below.
- Sources: all five exist; OpenAlex confirms both Church articles.
- Filler: none found.

### Notes (not failures)

- The Bowers sentence on permissiveness is correct, but its ledger excerpt does not show it. Replace the excerpt with: "some change agents frequently confuse the advisability of being democratic, participative, and not given to status pretentiousness with being permissive, non-directive, and non-committal".
- "many OD consultants had come to support" should be "many OD consultants support". The source describes no change over time.
- "The survey records what practitioners perceived, not what their work achieved." has no citation. The abstract says it measured "respondents' perceptions", so add [@church-1994].
- Ledger page numbers for Gutknecht should be: democratic workplaces p. 95, normative list p. 97, "whatever works" and "elitist" p. 98.

### Opened

- https://www.employment-studies.co.uk/system/files/resources/files/wp22.pdf
- https://core.ac.uk/download/56684071.pdf
- https://archive.org/stream/DTIC_AD0711312/DTIC_AD0711312_djvu.txt (same Bowers report; the DTIC link refused direct reading)
- https://api.openalex.org/works/doi:10.1108/09534819210021438
- https://api.openalex.org/works/doi:10.1177/1059601194191002
