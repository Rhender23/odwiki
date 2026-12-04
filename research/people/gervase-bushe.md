---
id: person:gervase-bushe
kind: person
living: true
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-03
searches:
  - { where: web search, query: "\"Gervase Bushe\" Beedie profile professor", note: "Returned unrelated Beedie and UBC pages; no useful result." }
  - { where: web search, query: "Gervase Bushe Simon Fraser University Beedie School of Business organization development", note: "Found the Beedie profile (redirects to the school home page, so not read), his professional bio at gervasebushe.ca, the SFU Centre for Dialogue associate page, and the Kenward (2017) handbook chapter DOI." }
  - { where: OpenAlex, query: "search=When is appreciative inquiry transformational meta-case analysis", note: "Bushe and Kassam (2005), JABS 41(2), 161-181; abstract read from abstract_inverted_index." }
  - { where: web search, query: "Bushe Marshak 2009 \"Revisioning Organization Development\" diagnostic dialogic premises Journal of Applied Behavioral Science", note: "Found a full-text PDF copy of Bushe and Marshak (2009); DOI confirmed through Crossref." }
  - { where: Crossref, query: "works/10.1007/978-3-319-52878-6_69", note: "Confirmed Kenward chapter, pages 231-248, issued 2017." }
  - { where: web search, query: "Bushe \"Appreciative inquiry is not (just) about the positive\" OD Practitioner 2007 pdf", note: "Champlain AI Commons page gives only the abstract; full text not reached. Not used." }
  - { where: web search, query: "Bushe Marshak \"Dialogic Organization Development\" Berrett-Koehler 2015 book", note: "Found the Berrett-Koehler (bkconnection.com) book page; read its description and author notes." }
  - { where: OpenAlex, query: "search=Reflections OD or not OD that is the question Oswick", note: "Oswick (2013) abstract, a critique of the turn to emergent, discourse-based OD. The abstract does not name Bushe; the full text was not opened, so it cannot show whether the article discusses him." }
sources_read:
  - { id: bushe-probio, tier: primary, read: full-text, note: "Bushe's professional bio on his own site, gervasebushe.ca. Self-published and promotional in tone; used only for public professional facts (title, degree, training, books, memberships, recognitions). Claims of consulting results are not used." }
  - { id: kenward-2017, tier: secondary, read: abstract, note: "Tom Kenward (Roffey Park Institute), chapter on Bushe in The Palgrave Handbook of Organizational Change Thinkers (Springer, 2017), pp. 231-248. Peer-edited reference handbook; only the abstract and keywords were read. Sympathetic framing typical of the handbook." }
  - { id: bushe-kassam-2005, tier: primary, read: abstract, note: "Bushe and Kassam, JABS 41(2), 161-181 (2005). Peer-reviewed meta-case analysis of 20 published appreciative inquiry cases. Abstract read via OpenAlex." }
  - { id: bushe-marshak-2009, tier: primary, read: full-text, note: "Bushe and Marshak, JABS 45(3), 348-368 (2009). Read in full from a PDF copy hosted by a training network's resource library; DOI 10.1177/0021886309335070 confirmed by Crossref. Peer-reviewed. The authors advocate for the dialogic practices they describe." }
  - { id: bk-dialogic-od-2015, tier: primary, read: excerpt, note: "Berrett-Koehler's book page for Dialogic Organization Development (2015), edited by Bushe and Marshak: description and author notes. Publisher marketing text; used only for publication date, editors, and the book's own description of its subject." }
  - { id: sfu-dialogue-bushe, tier: secondary, read: full-text, note: "Simon Fraser University Centre for Dialogue associate page for Bushe. Institutional page, undated as a whole; used to confirm his title from a source other than his own site and the 2019 HR Magazine ranking." }
  - { id: oswick-2013, tier: secondary, read: abstract, critical: true, note: "Cliff Oswick, Journal of Change Management 13(4), 371-381 (2013). Abstract read via OpenAlex. Criticizes current OD's turn away from problem-centred diagnosis toward emergent, discourse-based approaches. The abstract does not name Bushe and the full text was not opened, so it is not used in the entry about him." }
claims:
  - { claim: "Bushe is the Professor of Leadership and Organization Development at the Beedie School of Business.", source: bushe-probio, location: "paragraph 1", excerpt: "Gervase (pronounced Jervis) Bushe is the Professor of Leadership and Organization Development", read: full-text }
  - { claim: "The SFU Centre for Dialogue also lists him as Professor of Leadership and Organization Development at the Beedie School of Business at SFU.", source: sfu-dialogue-bushe, location: "associate profile", excerpt: "Professor of Leadership and Organization Development at the Beedie School of Business at SFU", read: full-text }
  - { claim: "He received a PhD in Organizational Behavior from Case Western Reserve University.", source: bushe-probio, location: "education paragraph", excerpt: "Gervase received his Ph.D. in Organizational Behavior from Case Western Reserve University.", read: full-text }
  - { claim: "He was trained in laboratory education methods at the Sir George Williams Centre in Montreal.", source: bushe-probio, location: "education paragraph", excerpt: "He was trained in laboratory education methods at the Sir George William's Centre", read: full-text }
  - { claim: "For the first 20 years of his career he focused on designing collaborative organizations.", source: bushe-probio, location: "career paragraph", excerpt: "For the first twenty years of his career Dr. Bushe focused on the design of collaborative organizations", read: full-text }
  - { claim: "Clear Leadership (2009) has been translated into nine languages.", source: bushe-probio, location: "books paragraph", excerpt: "Clear Leadership (2009) has been translated into 9 languages", read: full-text }
  - { claim: "He wrote The Dynamics of Generative Change (2020).", source: sfu-dialogue-bushe, location: "associate profile", excerpt: "His latest book, The Dynamics of Generative Change (2020), offers a practical alternative to traditional planned change", read: full-text }
  - { claim: "He has twice won the Douglas McGregor award for research papers.", source: bushe-probio, location: "recognition paragraph", excerpt: "he has won the prestigious Douglas McGregor award twice for his research papers", read: full-text }
  - { claim: "In 2016 HR Magazine added him to its list of the 30 most influential HR thinkers.", source: bushe-probio, location: "recognition paragraph", excerpt: "In 2016 the UK-based HR Magazine added him to their list of the 30 most influential HR thinkers in the world.", read: full-text }
  - { claim: "In September 2019 HR Magazine ranked him 12th.", source: sfu-dialogue-bushe, location: "associate profile", excerpt: "In September 2019 he was ranked 12th", read: full-text }
  - { claim: "He is a member of the NTL Institute and an Associate of the Taos Institute.", source: bushe-probio, location: "memberships paragraph", excerpt: "He is a member of the NTL Institute of Applied Behavioral Science", read: full-text }
  - { claim: "The Taos Institute is described as an institute for social construction theory and practice.", source: bushe-probio, location: "memberships paragraph", excerpt: "an Associate of the Taos Institute for social construction theory and practice", read: full-text }
  - { claim: "Kenward describes Bushe as having explored, challenged, and evolved the field of organizational change for four decades.", source: kenward-2017, location: "abstract, first sentence", excerpt: "Gervase R. Bushe, for four decades and counting, has explored, challenged, and evolved the field of organizational change.", read: abstract }
  - { claim: "Kenward says Bushe worked to define, test, refine, and amplify appreciative inquiry as a method.", source: kenward-2017, location: "abstract", excerpt: "to help define, test, refine, and amplify its power and effectiveness as a method", read: abstract }
  - { claim: "Kenward credits Bushe with the Clear Leadership method and program.", source: kenward-2017, location: "abstract", excerpt: "the widely used Clear Leadership method and program", read: abstract }
  - { claim: "Kenward notes Bushe's early work on parallel learning structures.", source: kenward-2017, location: "abstract", excerpt: "his early work on parallel learning structures", read: abstract }
  - { claim: "Kenward links Bushe's work to experiential laboratory education such as T-groups and to the action research tradition.", source: kenward-2017, location: "abstract", excerpt: "experiential laboratory education such as T-groups and the action research tradition", read: abstract }
  - { claim: "Bushe and Kassam reviewed 20 cases of appreciative inquiry used to change social systems.", source: bushe-kassam-2005, location: "abstract", excerpt: "Twenty cases of the use of appreciative inquiry (AI) for changing social systems", read: abstract }
  - { claim: "Only seven of the 20 cases (35%) showed transformational outcomes.", source: bushe-kassam-2005, location: "abstract", excerpt: "only seven (35%) showed transformational outcomes", read: abstract }
  - { claim: "The transformational cases focused on changing how people think rather than what they do.", source: bushe-kassam-2005, location: "abstract", excerpt: "a focus on changing how people think instead of what people do", read: abstract }
  - { claim: "The transformational cases also supported self-organizing change that flowed from new ideas.", source: bushe-kassam-2005, location: "abstract", excerpt: "a focus on supporting self-organizing change processes that flow from new ideas", read: abstract }
  - { claim: "Bushe and Marshak identified a split in the practice of OD.", source: bushe-marshak-2009, location: "p. 348, abstract", excerpt: "This article identifies a bifurcation in the practice of organization development (OD)", read: full-text }
  - { claim: "They described Diagnostic OD as gathering data to compare a team or organization against a prescriptive model.", source: bushe-marshak-2009, location: "p. 351", excerpt: "the attempt to gather data to compare a given team or organization against a prescriptive model", read: full-text }
  - { claim: "They described Dialogic OD as assuming that organizations are socially co-constructed realities.", source: bushe-marshak-2009, location: "p. 360", excerpt: "they assume organizations are socially coconstructed realities", read: full-text }
  - { claim: "In 2009 Bushe was an associate professor at the Segal Graduate School of Business, Simon Fraser University.", source: bushe-marshak-2009, location: "p. 368, author notes", excerpt: "Gervase R. Bushe is an associate professor at the Segal Graduate School of Business, Simon Fraser", read: full-text }
  - { claim: "Bushe and Marshak edited Dialogic Organization Development, published May 4, 2015.", source: bk-dialogic-od-2015, location: "book page, details", excerpt: "05/04/2015", read: excerpt }
  - { claim: "The book presents Dialogic OD as an alternative to the classical action research approach to planned change.", source: bk-dialogic-od-2015, location: "book description", excerpt: "Dialogic Organization Development is a compelling alternative to the classical action research approach to planned change.", read: excerpt }
---

## Scope plan

Person: Canadian organization development scholar, professor at Simon Fraser University's Beedie School of Business. Field: organization development, appreciative inquiry, team and leadership development, dialogic OD. Living (file marks living: true). Public professional facts only; no personal details.

Aliases: Gervase R. Bushe, Gervase Bushe.

Leads (unverified; titles from search results, none opened): Bushe, Clear Leadership (Davies-Black, 2001, later editions); Bushe and Marshak (eds.), Dialogic Organization Development: The Theory and Practice of Transformational Change (Berrett-Koehler, 2015); Bushe, "Generativity and the transformational potential of appreciative inquiry"; Bushe, "Appreciative inquiry is not (just) about the positive," OD Practitioner, 2007; Bushe and Kassam, "When is appreciative inquiry transformational?" JABS, 2005; Bushe and Marshak, "The dialogic mindset," 2014 or 2015 (check). Primary pages: SFU Beedie profile (beedie.sfu.ca/profiles/GervaseBushe) and gervasebushe.ca professional bio, both seen only in results.

Critical sources: critiques of AI by Grant and Humphries (2006), Bushe's own critique of AI's positivity; criticism of dialogic OD's evidence base.

Neighbors: Robert Marshak (collaborator), David Cooperrider, Kenneth Gergen, Peter Block.

Living-person check: use the SFU profile and his site for current status; do not infer.

Queries: "Gervase Bushe" Beedie profile; Bushe Kassam appreciative inquiry transformational; "Clear Leadership" Bushe; Bushe Marshak dialogic OD; "Gervase Bushe" CV. Use OpenAlex, Crossref, SFU, publisher pages.

## Sourced life facts

Bushe is living. His own professional bio and the SFU Centre for Dialogue page both describe him in the present tense as Professor of Leadership and Organization Development at the Beedie School of Business, Simon Fraser University [bushe-probio] [sfu-dialogue-bushe]. Kenward's handbook chapter gives his full name as Gervase Roy Bushe in its title [kenward-2017]. No source opened gives a birth year or birthplace, and none is sought beyond public professional sources, under the living-persons policy. Nationality is not stated in any source opened, so the scope plan's "Canadian" is not adopted.

## Education and training

His professional bio states that he received a PhD in Organizational Behavior from Case Western Reserve University and that he was trained in laboratory education methods at the Sir George Williams Centre for Human Relations and Community Studies in Montreal [bushe-probio]. The bio does not give a year for either. It also calls him a certified T-group facilitator. Kenward's abstract says his work draws on experiential laboratory education such as T-groups and on the action research tradition [kenward-2017]. No source opened names his doctoral adviser or gives undergraduate or master's degrees.

## Career and affiliations

The professional bio says his career spans more than four decades and that for the first twenty years he focused on the design of collaborative organizations [bushe-probio]. In 2009 the author note of the JABS article named him an associate professor at the Segal Graduate School of Business, Simon Fraser University [bushe-marshak-2009]. He now holds the title Professor of Leadership and Organization Development at the Beedie School of Business [bushe-probio] [sfu-dialogue-bushe]. He is a member of the NTL Institute of Applied Behavioral Science and an Associate of the Taos Institute, which his bio describes as an institute for social construction theory and practice [bushe-probio]. The bio names corporate clients and reports results of consulting work; these are self-reported and are not used. Dates of his appointments at Simon Fraser are not stated in any source opened.

## Teachers, collaborators, and students

Robert J. Marshak is his main co-author on Diagnostic and Dialogic OD: they wrote the 2009 JABS article together and co-edited Dialogic Organization Development (2015) [bushe-marshak-2009] [bk-dialogic-od-2015]. Aniq Kassam co-wrote the 2005 meta-case analysis of appreciative inquiry [bushe-kassam-2005]. No source opened names his teachers at Case Western Reserve or at the Sir George Williams Centre, or names his doctoral students. David Cooperrider and Kenneth Gergen appear in the scope plan as neighbors, but no source opened documents a direct working relationship, so none is recorded.

## Contributions

Appreciative inquiry: Kenward credits Bushe with helping to define, test, refine, and amplify appreciative inquiry as a method [kenward-2017]. With Kassam he reviewed 20 published cases of appreciative inquiry used to change social systems and found that only seven (35%) showed transformational outcomes. Those seven focused on changing how people think rather than what they do and on supporting self-organizing change that flowed from new ideas [bushe-kassam-2005].

Diagnostic and Dialogic OD: with Marshak he argued in 2009 that OD practice had split in two. Diagnostic OD gathers data to compare a team or organization against a prescriptive model; Dialogic OD assumes organizations are socially co-constructed realities [bushe-marshak-2009]. The 2015 edited book presents Dialogic OD as an alternative to the classical action research approach to planned change [bk-dialogic-od-2015]. Kenward calls this the work now becoming known as Dialogic OD [kenward-2017].

Clear Leadership: Kenward names the Clear Leadership method and program as one of his contributions [kenward-2017]. His bio says the book Clear Leadership (2009 edition) has been translated into nine languages [bushe-probio].

Parallel learning structures: Kenward's abstract notes his early work on parallel learning structures [kenward-2017]; the work itself was not opened.

Generative change: the SFU page names The Dynamics of Generative Change (2020) as his latest book [sfu-dialogue-bushe].

## Reception and critique

Kenward's chapter in The Palgrave Handbook of Organizational Change Thinkers treats him as one of the field's change thinkers and says he has explored, challenged, and evolved organizational change for four decades [kenward-2017]. His bio reports two Douglas McGregor awards for research papers and his 2016 listing among HR Magazine's 30 most influential HR thinkers [bushe-probio]; the SFU page reports a 12th-place ranking in September 2019 [sfu-dialogue-bushe]. For critique, Oswick (2013) faulted current OD for neglecting problem-centred diagnostic approaches in favor of emergent ones and for marginalizing materiality in discourse-based techniques [oswick-2013]. Only Oswick's abstract was read. It does not name Bushe, and an abstract cannot show whether the full article discusses him, so this critique is left out of the entry. The planned critique sources (Grant and Humphries 2006; Bushe 2007 on positivity) were not opened.

## Open questions

- Year of his PhD from Case Western Reserve University and his dissertation topic.
- Years of his appointments at Simon Fraser University and the date he became full professor.
- First edition and year of Clear Leadership; only the 2009 edition is named in the bio.
- Which papers won the two Douglas McGregor awards, and in which years.
- Published critiques that address his work by name.

## Proposed links and relations

- known_for: method:appreciative-inquiry [kenward-2017, bushe-kassam-2005]; concept:dialogic-od [bushe-marshak-2009]; work:dialogic-organization-development (planned) [bk-dialogic-od-2015].
- related: person:robert-marshak, his co-author [bushe-marshak-2009] [bk-dialogic-od-2015]. Not studied_with: no opened source says he studied with Marshak.
- affiliations: organization:ntl-institute [bushe-probio].
- related: concept:diagnostic-od, concept:diagnostic-vs-dialogic-od, concept:social-constructionism, method:t-groups, concept:action-research.

## Living-person check

Bushe is treated as living. His own site and the SFU Centre for Dialogue page describe him in the present tense in his current post [bushe-probio] [sfu-dialogue-bushe]. The entry uses only professional facts: title, degree, training, books, memberships, awards, and published work. It omits personal details, client names and self-reported consulting results, and any birth year, which no source opened gives.
