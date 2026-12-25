---
id: model:mckinsey-7s
round: 2
verdict: pass
reviewed: 2026-12-25
reviewer_model: "claude-opus-5-6"
entry_hash: 706019293b6e62e1
research_hash: ce037a22c6ba80a9
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 39
claims_failed: 0
---

## Findings

All round 1 failures are fixed.

- Claims: pass. 39 rows: 35 unchanged rows carry forward from round 1. Four were re-read directly:
  - Rosenzweig (previously failed): the text is in the Wikipedia article "In Search of Excellence", under "The halo effect": "it was not possible to identify the traits that make a company perform simply by studying already-performing companies". The entry now cites that article and says the report comes from Wikipedia.
  - Collins, both rows: the abstract says the project "has had a profound and enduring impact on management education" and persists "because critics and educators have failed to engage meaningfully with the managerial practices" of the firms called excellent. "Partly" is gone from the entry.
  - Use: the 7S article says the model is "most often used as an organizational analysis tool to assess and monitor changes in the internal situation of an organization".
- Definition: pass. Unchanged. It names a framework, its subject, and all seven elements.
- Summary: pass. 51 words. The unsupported last sentence was replaced by one that matches the use row.
- Sources: pass. The added source exists, its title is right, and `consulted: full-text` matches the research file. The other five are unchanged.
- Coverage: pass. "has drawn criticism" now cites Collins, whose article, "The rotten core of In Search of Excellence", is itself such a criticism. Peters is cited only for the book including the framework.
- Filler: pass. None in the new text.

Note (not a failure): the Wikipedia text spells the name "Rosenzweigh", but its reference list gives "Rosenzweig, Phil". The entry's spelling is right.

Opened this round (read directly):
- https://en.wikipedia.org/wiki/In_Search_of_Excellence
- https://en.wikipedia.org/wiki/McKinsey_7S_Framework
- https://api.openalex.org/works/doi:10.1177/13505076241290454
