---
id: method:team-building
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: f5085058022064f1
research_hash: 68e230d87c672d1c
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 37
claims_failed: 1
---

## Findings

**Failures (fix all)**

1. Claims: "A United States Air Force laboratory ran a team development program that was voluntary, and its survey guaranteed anonymity [@rutley-1980]." The voluntary program is supported. The survey was not the laboratory's or the program's: the questionnaire was developed by Air Force Institute of Technology researchers (Stahl, McNichols, and Manley, 1978) and used to assess the program. Replace with: "A 1980 thesis by William Rutley assessed a team development program at a United States Air Force laboratory. The program was completely voluntary. The survey used in the assessment was also voluntary, with anonymity guaranteed [@rutley-1980]." Correct the ledger row "Survey completion in that program was voluntary" to say "Completion of the survey used to assess the program was voluntary".
2. Coverage: "There is no single script." No citation and no ledger row. Cut. The next sentence can open the section: "One described approach starts with the team diagnosing itself and then works on the problems it found [@nrc-1994]."

**Checks**

- Definition: pass. A method, at the level of the work group, with its four areas. Not circular, and separated from team training. The first use of the term is recorded as a gap.
- Claims: all 37 rows checked; 36 hold, 1 fails (item 1).
- Summary: pass. Under 60 words. The dates come from Wesner and "partly on group training" from Zand.
- Sources: pass. All ten exist and `consulted` matches the research file. The Beckhard 1972 content is marked as reported by the INSEAD paper.
- Filler: pass.

**Notes (not failures)**

- NRC 1994: "Attitudes and perceptions improved more consistently than behavior" is the chapter's report of Tannenbaum et al. (1992), a review of 17 studies. The rigor finding comes from earlier reviews. Clearer wording: "It cited a 1992 review in which attitudes and perceptions improved more consistently than behavior."
- Zand's text says the programs kept "some sensitivity training" and also calls them team building "without sensitivity training". The entry reports both faithfully, but the two sentences read as a contradiction.
- "Its focus has since widened" follows Wesner's 1970s sentence, but Shuffler's comparison is with the original group process work.
- The Air Force case reports no outcome although it sits under "Cases and outcomes".

**Opened**

- https://pmc.ncbi.nlm.nih.gov/articles/PMC6438631 (all excerpts found; the last part of the page was not read)
- https://nap.nationalacademies.org/read/2303/chapter/10
- https://pages.stern.nyu.edu/~dzand/ODC%20-a%20Reflection%20v2.pdf
- https://flora.insead.edu/fichiersti_wp/inseadwp2012/2012-50.pdf
- https://apps.dtic.mil/sti/pdfs/ADA093176.pdf (all excerpts found; the last part was not read)
- OpenAlex abstracts: 10.1177/1046496408328821, 10.1177/104649649903000303, 10.1177/105960118100600311, 10.1111/j.1744-6570.1967.tb01525.x, and Wesner (https://openalex.org/W2566564114)
