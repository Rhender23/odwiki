---
id: model:immunity-to-change
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: claude-opus-5-6
entry_hash: df8b0bc4a70dee0a
research_hash: 7f9b5b12ef2faab7
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: fail, filler: pass }
claims_checked: 30
claims_failed: 2
---

## Findings

Round 1. **Fails.** All 30 ledger excerpts were found, but the two success-rate rows are presented as the wrong person's finding, and one sentence has no ledger row.

### Failures

1. **Success rates attributed to the wrong source (two rows).** Entry: "Reams reports that the original four-column design gave good results for only 60 to 70 percent of people, and that 30 to 40 percent did not reach a useful big assumption [@reams-2009]." Placed after Reams's own coursework and client results, this reads as Reams's finding. Reams is relaying Kegan and Lahey's 2009 book, which describes how they "noticed that around 30-40% of people did not get to a really profound and useful big assumption." The figures are second-hand and come from the originators.
   Replace with: "Reams relays figures from Kegan and Lahey's 2009 book: the original four-column design gave really good results for only 60 to 70 percent of people, and 30 to 40 percent did not reach a really useful big assumption [@reams-2009]." Reword both ledger claims to say the same.
2. **Coverage.** "The school's account says the authors worked out ways to diagnose and overcome the immunity with businesspeople, doctors, educators, and consultants [@hgse-2001]." This has no ledger row. The page does support it: "Through their work with many businesspeople, doctors, educators, and consultants". Keep the sentence and add a row with that excerpt.

### Checks

- **Claims: fail.** The two rows above. The other 28 are supported. Wikipedia and the Helsing and Bochman abstracts were read as source text; the other sources were confirmed through WebFetch.
- **Coverage: fail.** See failure 2.
- **Definition: pass.** Says it is a model, what it explains, and its three parts. The borrowing from the biological immune system is shown in the quotation "like an immune system".
- **Summary: pass.** 51 words, plain. The 2001 date and link to adult development are supported.
- **Sources: pass.** All eight exist and `consulted` matches the research file.
- **Filler: pass.** None found.

### Notes (not failures)

- Reams places the 60-70% sentence on p. 178, according to WebFetch. The ledger says p. 177.
- Bochman and Kroth say Model I "should be considered a competing commitment". The entry's "can be read as" is weaker.
- Wikipedia says the 2001 book "jettisons the theoretical framework" of Kegan's earlier books. The entry says the map does not use "orders of consciousness", which is consistent but milder.
- Kjellström's firsthand evidence comes from university courses; the organizational evidence is from cited sources, according to WebFetch's reading of the article.
- The Reams client success was a two-day session with one senior management team. Saying so would help readers weigh it.
- Kjellström wrote in 2009, "I have found no studies that address inadequacies or tests of effectiveness" (p. 117). The row is in the ledger but unused, and would suit the evidence section.
- Lahey is named as co-author in the text but not in `originators`.

### Opened this round

- https://en.wikipedia.org/wiki/Robert_Kegan (read directly)
- https://www.gse.harvard.edu/ideas/news/01/01/how-way-we-talk-can-change-way-we-work (WebFetch)
- https://mindsatwork.com/our-thinking/immunity-to-change (WebFetch)
- http://integral-review.org/documents/Reams,%20Immunity%20to%20Change%20Vol.%205%20No.%201.pdf (WebFetch, twice)
- https://hj.diva-portal.org/smash/get/diva2:285871/FULLTEXT01.pdf (WebFetch, twice)
- https://radar.brookes.ac.uk/radar/file/f5ae7935-4f36-44bf-9d13-c012becb1afe/1/vol13issue2-paper-02.pdf (WebFetch)
- OpenAlex abstracts, read directly: 10.17763/haer.78.3.888l759g1qm54660, 10.1177/174183051501300203, 10.1108/09696471011043090
