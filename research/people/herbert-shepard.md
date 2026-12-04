---
id: person:herbert-shepard
kind: person
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-03
searches:
  - { where: web search, query: "\"Herbert A. Shepard\" organization development Esso Case Western obituary 1985", note: "Wikipedia and mirrors only; Wikipedia opened as a pointer, not a source." }
  - { where: Wikipedia, query: "Herbert_A._Shepard", note: "Gives 1919-1985 and Canadian-born; its references are mostly unrelated books and do not support these dates. Used only to find the PDI memorial page." }
  - { where: web search, query: "\"Herbert Shepard\" Palgrave Handbook of Organizational Change Thinkers chapter", note: "Checked one page of the handbook contents; no Shepard chapter found there." }
  - { where: web search, query: "\"Herb Shepard\" OR \"Herbert Shepard\" organization development pioneer \"Case Western\" doctoral program Esso Bayway Blake Mouton history", note: "Found Blake and Mouton (1979) and the Case Western organizational behavior department page." }
  - { where: web search, query: "\"Herbert A. Shepard\" 1919 1985 memoriam Journal of Applied Behavioral Science OR \"OD Practitioner\"", note: "No obituary found; found Zand's reflection on OD history." }
  - { where: OpenAlex, query: "raw_author_name.search:Herbert A. Shepard, 1950-1990", note: "45 works listed; abstracts present for a few, including the 1970 JABS article." }
  - { where: web search, query: "Bennis Shepard \"A theory of group development\" 1956 pdf", note: "Original not found open; Tuckman (1965) review opened instead." }
  - { where: Crossref, query: "Tuckman 1965 Developmental sequence in small groups", note: "Confirmed DOI 10.1037/h0022100." }
sources_read:
  - { id: pdi-shepard-memorial, tier: secondary, read: full-text, note: "Memorial tribute and bibliography on the Professional Development Institute (PDI) site, signed by Alain Paul Martin. Undated web page. PDI was a firm Shepard led, so the tribute is written by an associate and is favorable. Its career claims are attributed in the entry, not adopted as settled fact." }
  - { id: blake-mouton-1979, tier: primary, read: full-text, critical: true, note: "Robert Blake and Jane Mouton, Training and Development Journal, September 1979, pp. 12-20. A first-hand account by Shepard's colleagues at Esso. It disputes the common view of Shepard's role in the Bayway OD work. The narrator is not named in the text but writes as Blake. Self-interested: it argues for Blake and Mouton's priority." }
  - { id: tuckman-1965, tier: secondary, read: full-text, note: "Tuckman's review of small-group development studies, Psychological Bulletin 63(6). Peer-reviewed and widely cited. Summarizes Bennis and Shepard (1956) among T-group studies." }
  - { id: zand-2009, tier: secondary, read: full-text, note: "Dale Zand, NYU Stern, revised 2009 version of a 2002 ODC Newsletter reflection on OD history. Zand was trained by Shepard among others, so it is a participant's memoir rather than a scholarly history. Page numbers in the PDF were read inconsistently by the fetch tool (pp. 4-5 and 7-8)." }
  - { id: shepard-1970, tier: primary, read: abstract, note: "Shepard's article in The Journal of Applied Behavioral Science 6(3), 259-266. Abstract read via OpenAlex inverted index." }
  - { id: cwru-ob-department, tier: secondary, read: full-text, note: "Case Western Reserve Weatherhead School department page. Institutional self-description. Does not mention Shepard, so it does not confirm that he founded the program. Not used in the entry." }
claims:
  - { claim: "Shepard received his doctorate in Industrial Economics at MIT.", source: pdi-shepard-memorial, location: "tribute, paragraph 1", excerpt: "He held faculty posts at several universities including M.I.T., where he received his doctorate in Industrial Economics.", read: full-text }
  - { claim: "The PDI tribute credits Shepard with the first large-scale OD experiments, at Esso in the late 1950s.", source: pdi-shepard-memorial, location: "tribute", excerpt: "Herb conducted the first large-scale experiments in Organization Development, while at Esso in the late fifties,", read: full-text }
  - { claim: "The PDI tribute says he founded and directed the first doctoral program in OD at Case Western.", source: pdi-shepard-memorial, location: "tribute", excerpt: "He founded and directed the first doctoral program in Organization Development at Case Western;", read: full-text }
  - { claim: "He developed a residency in administrative psychiatry at Yale University School of Medicine.", source: pdi-shepard-memorial, location: "tribute", excerpt: "developed a residency in administrative psychiatry at Yale University School of Medicine,", read: full-text }
  - { claim: "He was president of the Gestalt Institute of Cleveland.", source: pdi-shepard-memorial, location: "tribute", excerpt: "was also President of The Gestalt Institute of Cleveland.", read: full-text }
  - { claim: "He was a former president of the Professional Development Institute.", source: pdi-shepard-memorial, location: "page title", excerpt: "Herbert Shepard, Former President, The Professional Development Institute", read: full-text }
  - { claim: "The tribute was written after his death, and Martin calls Shepard a mentor.", source: pdi-shepard-memorial, location: "tribute, closing", excerpt: "With his death, we have lost not only a mentor", read: full-text }
  - { claim: "Blake described the Baton Rouge seminars of the 1950s as only indirectly related to OD.", source: blake-mouton-1979, location: "p. 13", excerpt: "the seminars in the Fifties were antecedent to but unrelated to OD except in an indirect way.", read: full-text }
  - { claim: "In Bennis and Shepard's account, members of a training group first express dependence on the trainer.", source: tuckman-1965, location: "p. 391", excerpt: "the strong expression of dependency needs by the members toward the trainer", read: full-text }
  - { claim: "The PDI bibliography lists Blake, Mouton, and Shepard, Managing Intergroup Conflict in Industry, Gulf Publishing, 1964.", source: pdi-shepard-memorial, location: "bibliography", excerpt: "Blake, Mouton & Shepard, 1964. Managing Intergroup Conflict in Industry, Gulf Publishing, Houston.", read: full-text }
  - { claim: "Shepard and Blake, with Mouton helping, ran the T-group part of the Esso seminars at Baton Rouge in the 1950s.", source: blake-mouton-1979, location: "p. 13", excerpt: "Herb Shepard and I, with Jane Mouton helping me, took responsibility for the T-Group aspect.", read: full-text }
  - { claim: "Blake wrote that Shepard was present at Bayway periodically, not as the consultant responsible for shifting its culture.", source: blake-mouton-1979, location: "p. 14", excerpt: "yet not as an OD consultant in the sense of being concerned with or responsible for shifting the culture of that organization.", read: full-text }
  - { claim: "Blake wrote that Shepard's contribution was occasional and supportive of Blake's, contrary to what has often been said.", source: blake-mouton-1979, location: "p. 14", excerpt: "his contribution was occasional and supportive of my efforts rather than the other way around, as has frequently been said.", read: full-text }
  - { claim: "Blake and Mouton claimed the first recorded reference to organization development, in the Bayway setting.", source: blake-mouton-1979, location: "p. 13", excerpt: "We made the first recorded reference to organization development in this setting.", read: full-text }
  - { claim: "Tuckman cites Bennis and Shepard's A Theory of Group Development, Human Relations, 1956.", source: tuckman-1965, location: "p. 398, references", excerpt: "A theory of group development. Human Relations, 1956, 9, 415-437", read: full-text }
  - { claim: "Bennis and Shepard describe a power struggle in which counterdependent members challenge the leader.", source: tuckman-1965, location: "p. 392", excerpt: "see a similar power struggle in which counterdependents seek to usurp the leader, resulting in a conflict between counterdependents and dependents", read: full-text }
  - { claim: "They describe a third stage in which authority problems are resolved.", source: tuckman-1965, location: "p. 392", excerpt: "a third stage in which resolution of authority problems occurs", read: full-text }
  - { claim: "They describe a later conflict over intimacy versus aloofness.", source: tuckman-1965, location: "p. 393", excerpt: "another period of conflict, in which the issue is intimate social relations versus aloofness", read: full-text }
  - { claim: "Tuckman found general agreement in T-group studies that dependency is followed by conflict.", source: tuckman-1965, location: "p. 392", excerpt: "There appears to be general agreement that the dependency stage is followed by a stage of conflict", read: full-text }
  - { claim: "Zand credits Shepard (1956) with a theory of training by group methods built on valid communication.", source: zand-2009, location: "pp. 4-5", excerpt: "Shepard (1956) formulated a theory of training by group methods built around the concept of 'valid communication'", read: full-text }
  - { claim: "Zand defines valid communication as congruence between the private self and the public self.", source: zand-2009, location: "pp. 4-5", excerpt: "that is, congruence between the private self and the public, interpersonal self.", read: full-text }
  - { claim: "Blake and Shepard experimented with instrumented T-groups when demand for trained facilitators outran supply.", source: zand-2009, location: "pp. 7-8", excerpt: "Bob Blake and Herb Shepard began experimenting with \"instrumented\" T-groups.", read: full-text }
  - { claim: "Zand names Shepard among the many people who blazed a path for OD.", source: zand-2009, location: "p. 9", excerpt: "many people such as Warren Bennis, Ed Schein, Herb Shepard, ... and a host of others who blazed a path for OD.", read: full-text }
  - { claim: "Zand was trained as a facilitator by Bradford, McGregor, Bennis, Argyris, and Shepard.", source: zand-2009, location: "p. 10, biographical note", excerpt: "trained as a facilitator by Lee Bradford, Doug McGregor, Warren Bennis, Chris Argyris, and Herb Shepard.", read: full-text }
  - { claim: "Shepard argued that cultures are kept alive by self-validating processes.", source: shepard-1970, location: "abstract", excerpt: "Cultures are maintained through the operation of self-validating processes.", read: abstract }
  - { claim: "He treated the personal growth laboratory as a temporary system of new self-validating processes.", source: shepard-1970, location: "abstract", excerpt: "The personal growth laboratory becomes a temporary system of new self-validating processes.", read: abstract }
---

## Scope plan

Person: American organization behaviorist, an early figure in organization development, associated with Esso, Case Western Reserve, and the National Training Laboratories. Not living per the file. A Wikipedia page (opened, treated as a pointer only; it flags inconsistent citations) gives 1919 to 1985; verify elsewhere.

Aliases: Herbert A. Shepard, Herbert Allen Shepard, Herb Shepard.

Leads (unverified): Blake, Shepard and Mouton, Managing Intergroup Conflict in Industry (1964); Shepard, "Changing interpersonal and intergroup relationships in organizations," in March (ed.), Handbook of Organizations (1965); Shepard, "Explorations in observant participation"; Shepard and Bennis, "A theory of group development," Human Relations, 1956; Shepard, "Rules of thumb for change agents" (check; sometimes quoted); Shepard and Blake, "Changing behavior through cognitive change," 1962; Shepard's first Case Western OD doctoral program; Esso experiments, late 1950s, per Wikipedia.

Reviews and critiques: Bennis, Organization Development: Its Nature, Origins, and Prospects (1969); Burke, Organization Development: A Normative View; French and Bell histories; disputes over who coined "organization development" (Shepard, Blake, Mouton, McGregor, Beckhard); check Weisbord, Productive Workplaces, for a sourced account.

Neighbors: Robert Blake, Jane Mouton, Warren Bennis, Richard Beckhard, Douglas McGregor.

Queries: "Herbert Shepard" obituary 1985; Shepard Bennis group development 1956; "Herbert Shepard" Esso organization development; "who coined organization development" Shepard; "Herbert Shepard" Case Western OD doctoral program. Use OpenAlex, Crossref, Case Western archives, WorldCat.

## Sourced life facts

Shepard is not living. The PDI memorial tribute, read in full, speaks of "his death" and is written as a memorial [pdi-shepard-memorial]. It gives no birth or death date. Wikipedia gives 1919 to 1985 and calls him Canadian-born, but its cited references do not support those facts, so they are not used. No obituary, archive record, or dated biographical note was found. Birth year, death year, and birthplace stay open.

## Education and training

The PDI tribute states that he received his doctorate in Industrial Economics at MIT, where he also held a faculty post [pdi-shepard-memorial]. No source opened gives the year of the degree, his undergraduate education, or his dissertation. OpenAlex lists early publications under his name on the sociology of research groups in the mid-1950s (for example, "The Value System of a University Research Group," American Sociological Review, 1954), which the PDI bibliography also lists [pdi-shepard-memorial]. Only the titles were seen, so their content is not used.

## Career and affiliations

The PDI tribute says he held faculty posts at several universities including MIT; conducted what it calls the first large-scale OD experiments while at Esso in the late 1950s; founded and directed the first doctoral program in OD at Case Western; developed a residency in administrative psychiatry at Yale University School of Medicine; and was president of the Gestalt Institute of Cleveland and of the Professional Development Institute [pdi-shepard-memorial]. Blake and Mouton's 1979 account places him at Esso (Exxon) in the 1950s, running the T-group part of the Baton Rouge seminars with Blake [blake-mouton-1979]. The Case Western department page says its Department of Organizational Behavior created the field's first doctoral program in 1964, but it does not name Shepard [cwru-ob-department]. The two accounts are consistent but not linked by any source, so the entry attributes the Case Western claim to the tribute.

## Teachers, collaborators, and students

Collaborators: Warren Bennis, co-author of the 1956 group development theory [tuckman-1965]; Robert Blake and Jane Mouton, colleagues at Esso and co-authors of Managing Intergroup Conflict in Industry (1964) [blake-mouton-1979] [pdi-shepard-memorial]. Zand reports that Blake and Shepard experimented with "instrumented" T-groups, which ran without a trained facilitator, when demand for facilitators outran supply [zand-2009]. Students: Dale Zand lists Shepard among those who trained him as a facilitator, with Bradford, McGregor, Bennis, and Argyris [zand-2009]. Alain Paul Martin calls Shepard a mentor [pdi-shepard-memorial]. No source names his own teachers at MIT.

## Contributions

Group development: with Bennis he published "A Theory of Group Development" in Human Relations in 1956 [tuckman-1965]. Tuckman summarizes it as a sequence for training groups: dependence on the trainer, a power struggle between counterdependent and dependent members, resolution of authority problems, a phase of harmony, a further conflict over intimacy versus aloofness, and consensual validation [tuckman-1965].

Training theory: Zand credits Shepard (1956) with a theory of training by group methods centered on "valid communication," meaning congruence between the private self and the public self [zand-2009].

OD at Esso: Shepard and Blake ran the T-group work in the Baton Rouge seminars [blake-mouton-1979]; the PDI tribute credits Shepard with the first large-scale OD experiments at Esso [pdi-shepard-memorial].

Culture change: in 1970 he argued that cultures are maintained by self-validating processes and that the personal growth laboratory is a temporary system of new ones [shepard-1970].

## Reception and critique

In a closing note on people his paper left out, Zand names Shepard, with Bennis, Schein, Argyris, and many others, among those who blazed a path for OD [zand-2009]. The main dispute concerns credit for the Esso Bayway work. Blake, writing with Mouton, says that Shepard was at Bayway only periodically, not as the consultant responsible for shifting its culture, and that his contribution was "occasional and supportive" of Blake's rather than the reverse "as has frequently been said" [blake-mouton-1979]. Blake and Mouton also claim the first recorded reference to "organization development" in that setting [blake-mouton-1979]. The PDI tribute, by contrast, credits Shepard with the first large-scale OD experiments at Esso [pdi-shepard-memorial]. Both are interested parties. No neutral history was opened to settle the question, and the Bennis 1969 and French and Bell accounts in the scope plan were not opened.

## Open questions

- Birth year, death year, and birthplace (Wikipedia's 1919-1985 and "Canadian-born" are unsourced).
- Year of the MIT doctorate and dissertation title.
- Dates of his Esso employment and of his move to Case Western.
- Whether he founded the program Case Western dates to 1964 (no source links him to that date).
- Dates of his Yale, Gestalt Institute of Cleveland, and PDI roles.
- Who first used the term "organization development": Blake and Mouton claim it; no neutral history opened.
- Content of his 1965 Handbook of Organizations chapter and "Rules of thumb for change agents" (not opened).

## Proposed links and relations

- studied_with: none. Bennis, Blake, and Mouton were co-authors and colleagues; no source says Shepard studied with them. They are linked in the text instead.
- affiliations: organization:gestalt-institute-of-cleveland (planned) [pdi-shepard-memorial].
- Link in text: method:t-groups, person:bruce-tuckman (planned), study:esso-od-programs (planned), concept:organization-development, concept:organizational-culture.
