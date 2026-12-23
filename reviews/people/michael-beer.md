---
id: person:michael-beer
round: 1
verdict: fail
reviewed: 2026-12-23
reviewer_model: claude-opus-5-6
entry_hash: 964cbc5db76c7123
research_hash: 0f137c146b079479
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: fail, filler: pass }
claims_checked: 35
claims_failed: 3
---

## Findings

### Problems to fix

1. **"In their account, senior managers often approach change in a narrow, nonsystemic, and programmatic way [@beer-eisenstat-2000]."** "Often" is not in the article. It writes of senior managers, "they approach change in a narrow, nonsystemic and programmatic manner that does not address root causes", with no word on frequency. The entry also keeps the article's wording too closely. Replace with: "In their account, senior managers misjudge what change takes. They run piecemeal programs that miss the root causes [@beer-eisenstat-2000]."
2. **"won the Academy's Distinguished Scientist-Practitioner Award in 2006 [@hbs-profile]."** The award's name is not settled. The cited page says "Scientist-Practitioner" in its awards list but "Distinguished Scholar-Practitioner Award" in its biography. The school's live profile (www.hbs.edu/faculty/Pages/profile.aspx?facId=6421) says "Scholar-Practitioner" and gives no year. Replace the sentence with: "Beer was named an Academy of Management Fellow in 1997 and also received the Academy's Distinguished Scholar-Practitioner Award [@hbs-profile]." Change the ledger row to: claim "Beer received the Academy of Management's Distinguished Scholar-Practitioner Award."; source hbs-profile; location "biography"; excerpt "Distinguished Scholar-Practitioner Award".
3. **"Beer's current research asks what makes an effective organization [@hbs-profile]."** The cited page is an undated mirror that differs from the school's live profile. The live page does not carry this sentence, so "current" is not supported. Replace with: "Beer's research asks what makes an effective organization [@hbs-profile]."
4. **Source metadata, hbs-profile.** The URL is a cloudfront.net mirror. The page has Harvard Business School navigation, address and copyright line, but its text differs from the live profile: the live page lacks the 800-organizations, "current research" and 2006 award lines. Keep the URL, because it is what was read, and change the title to "Michael Beer - Faculty & Research (archived copy of profile)". The date it was written is unknown.
5. **Coverage: Beer's role in the strategic fitness process.** The summary calls the process Beer's work, but no ledger row says so. It is true. Replace "The process was developed at Becton Dickinson [@conference-board-bio]." with: "Beer and Eisenstat received a 1998 award for developing this process at Becton Dickinson [@conference-board-bio]." Add the row: claim "Beer and Russ Eisenstat received a 1998 award for developing the Strategic Fitness Process at Becton Dickinson."; source conference-board-bio; location "bio"; excerpt "Mike and Russ Eisenstat received the 1998 Organizational Development Institute Award"; read excerpt.
6. **Coverage: "Leppitt compared Beer and Nohria's model with other approaches".** True, but the ledger has no row for the comparison. Keep the sentence. Add the row: claim "Leppitt compared Beer and Nohria's model with 18 other change management approaches."; source leppitt-2006; location "abstract"; read abstract. Copy the excerpt from the abstract when adding it; I saw this passage only in paraphrase.

### Leads settled

- Lead 1 (Leppitt's comparison): true, row missing, item 6. Lead 2 ("often"): upheld, item 1. Lead 3 (Beer's role): true, row missing, item 5. Lead 4 (mirror): item 4.

### Checks

- Definition: pass. It gives the post and the main field of work.
- Claims: all 35 rows checked against opened pages. Three statements fail (items 1 to 3).
- Summary: pass. Under 60 words and every statement is true; the row for the strategic fitness process is counted under coverage.
- Sources: all seven opened, and titles and years match. Fails on the description of hbs-profile only (item 4).
- Coverage: fails on items 5 and 6.
- Filler: pass. No stock phrases.
- Living person: only professional facts are used.

### Notes (not failures)

- The Sloan page shows no byline or date. OpenAlex gives Michael Beer and Russell A. Eisenstat, 2000.
- *Managing Human Assets*, *The Critical Path to Corporate Renewal* and *Higher Ambition* have co-authors in the National Academy of Human Resources list. "Selected books" could say "some with co-authors".
- The National Academy page also has the sentence on more than 800 organizations, and is a steadier source for it than the mirror.
- The method in the Sloan article is called "Organizational Fitness Profiling". The entry does not name it, and does not say it is the strategic fitness process.

### URLs opened

- https://d3vgmmrg377kge.cloudfront.net/faculty/Pages/profile.aspx?facId=6421 : all hbs-profile passages found.
- https://www.hbs.edu/faculty/Pages/profile.aspx?facId=6421 : live profile; same title, different text (items 2 to 4).
- https://www.conference-board.org/bio/michael-beer : title, degrees, Becton Dickinson and Corning passages found.
- https://www.nationalacademyhr.org/sites/default/files/Public%20Fellows%20Directory/Michael%20Beer.pdf : all seven books found.
- https://www.library.hbs.edu/working-knowledge/breaking-the-code-of-change : all six passages found; dated April 16, 2001.
- https://sloanreview.mit.edu/?p=2835 : all five passages found.
- https://sloanreview.mit.edu/article/the-silent-killers-of-strategy-implementation-and-learning : same article; no byline or date.
- https://link.springer.com/referenceworkentry/10.1007/978-3-030-38324-4_31 : "mainly known for his work on organizational change" found.
- https://informahealthcare.com/doi/full/10.1080/14697010600683153 : "limitations of their model are exposed" and "inefficient dichotomy" found.
- https://api.crossref.org/works/10.1080/14697010600683153 : Nigel Leppitt, 2006, 6(3), 235-256.
- https://api.openalex.org/works?search=silent%20killers%20of%20strategy%20implementation%20and%20learning&per-page=3 : authorship and year.
