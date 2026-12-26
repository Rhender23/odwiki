---
id: method:art-of-hosting
round: 1
verdict: fail
reviewed: 2026-12-26
reviewer_model: "claude-opus-5-6"
entry_hash: b3635206d67bb525
research_hash: aec122649dde449f
checks: { definition: pass, claims: fail, summary: pass, sources: fail, coverage: pass, filler: pass }
claims_checked: 40
claims_failed: 3
---

## Findings

**Failures**

1. **Claims.** "A University of Minnesota report traces the roots to Toke Paludan Møller in the late 1980s." The report names three people from Denmark: Toke Paludan Moeller, Monica Nissén, and Jan Hein Nielsen. The ledger excerpt stops after the first name. Replace with: "A University of Minnesota report traces the roots to Toke Paludan Møller, Monica Nissén, and Jan Hein Nielsen, of Denmark, in the late 1980s." Extend the ledger claim and excerpt to match.
2. **Claims.** "Interviewees there also noted that there was not yet much literature or case study material." The sentence "There isn't yet a lot of literature, examples, or case studies" is the report's own text under "Lack of background resources", not attributed to interviewees. Replace with: "The Minnesota report also noted that there was not yet much literature or case study material." Correct the ledger claim too.
3. **Claims.** "At the University of Minnesota, where trainings began in 2011." The source says "The first trainings in Minnesota were held in 2011", which is the state. Replace with: "In Minnesota, where trainings began in 2011, most participants in a University of Minnesota study reported using many of the techniques at work and in personal life."
4. **Sources.** `quick-sandfort-2014` lists "Kathy Quick". The article and the Crossref record both give "Kathryn Quick". Change the author, and "Kathy Quick" in the body, to "Kathryn Quick".

**Fix in the same pass (not failures)**

- "Hunt found ... its language opaque": the thesis says the language of hosting "can be seen as opaque and inaccessible". Replace with "and said its language can be seen as opaque".
- "Some trainees said" (power and identity): the article speaks of a few participants. "A few trainees" is closer.
- "One practitioner quoted by Hunt": this is Tuesday Ryan-Hart, whom Hunt quotes from a 2012 report by Sandfort, Quick, and Stuber. The entry does describe it as second-hand.

**Passed**

- Definition: names a set of practices, who shares it, and what it is for; distinct from single methods such as World Café.
- Summary: under 60 words; supported by the community site and Wikipedia.
- Coverage: every other factual sentence traces to a ledger row.
- Filler: none found.
- Claims: all 40 rows checked; 3 failed as above. The Wikipedia, Schwartz, and Quick and Sandfort abstract rows were matched verbatim; the others were read through WebFetch.

**Opened:** https://artofhosting.org/?p=314 ; the Minnesota report PDF (conservancy.umn.edu) ; the Quick and Sandfort PDF (evans.uw.edu) ; the Hunt thesis PDF (spectrum.library.concordia.ca, both parts) ; the Magzan PDF (tfzr.rs) ; https://en.wikipedia.org/wiki/Art_of_Hosting ; OpenAlex records for 10.1080/19460171.2014.912959 and 10.1002/ev.20182 ; Crossref record for 10.1080/19460171.2014.912959
