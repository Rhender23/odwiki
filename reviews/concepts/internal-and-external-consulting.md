---
id: concept:internal-and-external-consulting
round: 1
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: a740407508d59427
research_hash: 891140763179839d
checks: { definition: fail, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 39
claims_failed: 2
---

## Findings

**Verdict: fail**, on a misattribution to Bianco, a definition its own source contradicts, and two unsupported first names.

### Failures

1. Claims (2 rows). "Bianco also argued that an internal consultant can gain many advantages of the external role through careful shaping of the job" and "One example is keeping an image of objectivity and not becoming tied to one part of the organization". Bianco presents both as Steele's advice: "Steele emphasizes the importance of conscious role shaping for the internal consultant", followed by the list with note 4 (Steele, F., 1982, *The role of the internal consultant*). Replace with: "Citing Steele, Bianco also reported that an internal consultant can gain many advantages of the external role through careful shaping of the job [@bianco-1985]. One suggestion is to keep an image of objectivity and not become tied to one part of the organization [@bianco-1985]." Correct both ledger rows to name Steele.
2. Definition. "the two positions from which a person gives professional help with change to an organization" is cited to Nordvall, who says on the same page: "An internal change agent is less likely to be a professional". The word "professional" is contradicted by the cited source and makes the definition too narrow. Replace with: "Internal and external consulting are the two positions from which a person helps an organization change: as one of its members, or as someone brought in from outside [@nordvall-1982]." Change `working_definition` to match.
3. Coverage. "Norma Gluckstern and Ralph Packard" has no ledger support for the first names. Bianco's text gives surnames, and the reference list gives "Gluckstern, N. B., & Packard, R. W. (1977)". Replace with "N. B. Gluckstern and R. W. Packard" and add a ledger row for the reference, or open a source that states the first names.

### Checks

- Claims: 39 of 39 rows checked, 2 failed (above). The Lippitt, Nordvall, and Bianco passages were read in the scanned text. The Pinto and Noah, Wright, and Barnes and Scott abstracts were read in full.
- Summary: 57 words. Every statement is supported.
- Sources: all six exist and are described correctly. The 1958 copyright page reads "Harcourt, Brace & World".
- Filler: no phrase from `src/lib/quality.js`.

### Notes (not failures)

- "The study also examines what stops them from achieving that identity": the abstract says "constraints upon". "What limits them in achieving" is closer.
- "many support staff and subject experts are now expected to act as consultants" dates from 2012. The abstract says "In many organizations".

### Opened

- https://archive.org/stream/in.ernet.dli.2015.132936/2015.132936.The-Dynamics-Of-Planned-Change_djvu.txt
- https://files.eric.ed.gov/fulltext/ED225472.pdf
- https://assets.td.org/m/6deb01b4304200ca/original/The-Internal-Consultant-and-the-Eternal-Struggle.pdf
- https://api.openalex.org/works/doi:10.5465/ambpp.1980.4976140 (abstract)
- https://api.openalex.org/works/doi:10.1111/j.1467-8551.2008.00585.x (abstract)
- https://api.crossref.org/works/10.1108/00197851211267992 (abstract)
