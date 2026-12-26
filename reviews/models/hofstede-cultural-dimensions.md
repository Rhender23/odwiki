---
id: model:hofstede-cultural-dimensions
round: 1
verdict: pass
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: 404d070ea4eb1e7b
research_hash: b2e59fa5d023c16c
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 35
claims_failed: 0
---

## Findings

Round 1. **Passes.** All 35 ledger rows are supported.

### Checks

- **Claims: pass.** The Wikipedia article and the seven journal abstracts were read as source text. Hofstede 2011 and Dimitrov were confirmed through WebFetch. The meta-analysis figures (598 studies, over 200,000 individuals, 0.18) and the direction of each comparison match the abstract.
- **Coverage: pass.** Every factual sentence traces to a row. The first names and descriptors of Kluckhohn and of Inkeles and Levinson are in Hofstede 2011, though not in the ledger.
- **Definition: pass.** Says it is a framework, that it applies to national cultures, and that it works by relative scores on value dimensions. The body separates it from individuals and from organizational culture.
- **Summary: pass.** 52 words, plain. Originator, data, and 1980 date are supported.
- **Sources: pass.** All ten exist. Dimitrov's 2014 date is not on the arXiv copy (submitted October 5, 2018), but OpenAlex dates the paper to 2014.
- **Filler: pass.** Critics' claims are attributed to the critics.

### Notes (not failures)

- `dimitrov` is a 2014 journal article: Economic Alternatives, issue 2, pages 30-60 (OpenAlex). The source record should say so instead of listing arXiv as publisher.
- Wikipedia reports that Hofstede Insights renamed masculinity and femininity "Motivation towards Achievement and Success" around late 2023 or early 2024. Worth adding.
- Uncertainty avoidance as "a society's tolerance for ambiguity" follows the source, but a high score means low tolerance. A short clause would help readers.
- Wikipedia describes a revised second edition in 1984. The "second edition" in the critiques is the 2001 one (Fougère and Moulettes). Adding the year would avoid confusion.
- Hofstede 2011 page numbers, as WebFetch reported them, differ from the ledger for Kluckhohn (p. 4, not 3) and for Inkeles and Levinson (p. 7, not 5).

### Opened this round

- https://en.wikipedia.org/wiki/Hofstede%27s_cultural_dimensions_theory (read directly)
- https://scholarworks.gvsu.edu/cgi/viewcontent.cgi?article=1014&context=orpc (WebFetch)
- https://arxiv.org/pdf/1810.02621 and https://arxiv.org/abs/1810.02621 (WebFetch)
- OpenAlex abstracts, read directly: 10.9707/2307-0919.1014, 10.1177/00187267025511004, 10.1177/0018726702551004, 10.5465/amr.2008.34421995, 10.2167/md051.0, 10.1177/0170840613517602, 10.1037/a0018938, 10.1177/0022022118798505
- OpenAlex title search for the Dimitrov paper
