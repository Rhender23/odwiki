---
id: model:ladder-of-inference
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: badc562f84bfb3f3
research_hash: c2830e405fbfad68
checks: { definition: pass, claims: pass, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 27
claims_failed: 0
---

## Findings

Round 1. **Fails** on one sentence. All 27 ledger rows are supported.

### Failure

1. **Coverage.** Entry: "[[model:model-i-and-model-ii|Model I]] is Argyris's name for a common theory of action." The sentence has no citation and no ledger row. Clark (p. 37) describes Model I more exactly, as a general theory-in-use that Argyris and colleagues identified and named, and as nearly universal. A theory-in-use is one kind of theory of action, so the entry's wording blurs the distinction Argyris drew.
   Replace with: "[[model:model-i-and-model-ii|Model I]] is the name Argyris and colleagues gave to a theory-in-use, the reasoning that actually guides behavior, which they found nearly universal [@clark-2021]." Add a ledger row with an excerpt copied from Clark p. 37. If the gloss on theory-in-use has no excerpt, cut the gloss.

### Checks

- **Claims: pass.** D'Eon, Schlegel, and Sakata were read as source text. Clark, Argyris 1991, McArthur, and Kim were confirmed through WebFetch.
- **Coverage: fail.** See above. Every other factual sentence traces to a row.
- **Definition: pass.** Says it is a model, that it concerns one person's reasoning, and what the steps run between.
- **Summary: pass.** 52 words, plain. Argyris as developer rests on Kim; the action science link rests on McArthur.
- **Sources: pass.** All seven exist and `consulted` matches the research file.
- **Filler: pass.** None found.

### Notes (not failures)

- The summary's "developed it as a tool of action science" joins two sources: Kim says Argyris developed it, and McArthur calls it a tool of action science. "Chris Argyris developed it, and it is a tool of action science" would be exact.
- The link label "defensive reasoning" points to the entry on defensive routines. Argyris 1991 is about reasoning. Consider plain text here.
- D'Eon calls *The Fifth Discipline* "their 1990 book", meaning Argyris and Senge. The entry rightly avoids repeating this, since the book is Senge's.
- The systems thinking page dates Kim's article February 23, 2016, but tags it "volume 4", so it may first have appeared earlier.
- The readable McArthur text stops after the bottom rung.

### Published entry content/people/chris-argyris.md

No conflict with what was read. It credits Argyris with the ladder, as Kim and Clark do. Its citations are the problem: "His concepts, including the ladder of inference and defensive routines, are widely used in OD consulting, leadership development, and management education [@yale-2013][@argyris-schon-1978]." WebFetch found no mention of the ladder or of defensive routines on the Yale page, and a 1978 book cannot support a statement about present use. The entry was not edited.

### Opened this round

- https://pmc.ncbi.nlm.nih.gov/articles/PMC9588189/ (read directly)
- https://scholar.valpo.edu/cgi/viewcontent.cgi?article=1042&context=mssj (WebFetch)
- https://med.uio.no/helsam/studier/evu/samfunnsmedisin-i-spesialistutdanningen-for-leger/2021-h%C3%B8st-litteraturliste/argyris---teaching-smart-people-to-learn.pdf (WebFetch)
- https://sk.sagepub.com/ency/edvol/embed/encyclopedia-of-action-research/chpt/ladder-inference (WebFetch)
- https://thesystemsthinker.com/paradigm-creating-loops-how-perceptions-shape-reality/ (WebFetch)
- https://news.yale.edu/2013/12/11/memoriam-chris-argyris-authority-organizational-behavior (WebFetch)
- OpenAlex abstracts, read directly: 10.22543/0796.241.1042, 10.36834/cmej.76000, 10.15766/mep_2374-8265.11034, 10.5465/amproc.2024.17968abstract
- Crossref and OpenAlex records for 10.4135/9781446294406.n210
