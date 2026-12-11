---
id: person:kim-cameron
kind: person
living: true
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-11
searches:
  - { where: web search, query: "Kim Cameron University of Michigan Ross School of Business faculty profile positive organizational scholarship", note: "Found the Ross faculty page, his CV on bus.umich.edu, the Center for Positive Organizations page, and the Springer record of Bright and Lavine (2021)." }
  - { where: Michigan Ross (michiganross.umich.edu), query: "faculty/kim-cameron", note: "Read in full. Header lists him as Professor Emeritus of Management and Organizations; the bio gives his named professorship, degrees, past deanship, and research focus." }
  - { where: University of Michigan (bus.umich.edu), query: "FacultyBios/CV/cameronk.pdf", note: "Read in full: education, positions with years, books, awards. Contact details on the CV are not recorded." }
  - { where: Center for Positive Organizations (positiveorgs.bus.umich.edu), query: "people/kim-s-cameron", note: "Read in full: co-founder of the center; latest book named." }
  - { where: Springer and Crossref, query: "10.1007/978-3-030-38324-4_35", note: "Bright and Lavine chapter on Cameron in The Palgrave Handbook of Organizational Change Thinkers (2021), pp. 367-381; abstract read." }
  - { where: OpenAlex, query: "search=exploring the relationships between organizational virtuousness and performance", note: "Cameron, Bright, and Caza (2004), American Behavioral Scientist 47(6), 766-790; abstract read." }
  - { where: OpenAlex, query: "search=Paradox in Positive Organizational Change Cameron", note: "Cameron (2008), JABS 44(1), 7-24; abstract read. Also showed the Fineman search did not match in OpenAlex." }
  - { where: web search, query: "Fineman 2006 On being positive: Concerns and counterpoints Academy of Management Review", note: "Abstract read on a university newsletter index page; bibliographic details and DOI confirmed through Crossref." }
sources_read:
  - { id: ross-cameron, tier: primary, read: full-text, note: "Michigan Ross faculty page. Institutional page with self-supplied bio; used for titles, degrees, past posts, and research focus. Header and body differ on current status (emeritus header, present-tense named professorship in the bio)." }
  - { id: cameron-cv, tier: primary, read: full-text, note: "His curriculum vitae hosted by the University of Michigan. Self-reported; used only for dated public professional facts (degrees, positions, books, awards). Personal contact details on it are not used." }
  - { id: positiveorgs-cameron, tier: primary, read: full-text, note: "Center for Positive Organizations people page. Institutional and promotional in tone; used for co-founder status and latest book only." }
  - { id: bright-lavine-2021, tier: secondary, read: abstract, note: "David S. Bright and Marc Lavine, chapter on Cameron in The Palgrave Handbook of Organizational Change Thinkers (Springer, 2021), pp. 367-381. Bright is a former co-author of Cameron (2004 study below), so the chapter is not independent. Abstract only." }
  - { id: cameron-bright-caza-2004, tier: primary, read: abstract, note: "Cameron, Bright, and Caza, American Behavioral Scientist 47(6), 766-790 (2004). Peer-reviewed empirical study; abstract read via OpenAlex." }
  - { id: cameron-2008, tier: primary, read: abstract, note: "Cameron, 'Paradox in Positive Organizational Change,' JABS 44(1), 7-24 (2008). Abstract read via OpenAlex; phrases reconstructed from the inverted index." }
  - { id: fineman-2006, tier: secondary, read: abstract, critical: true, note: "Stephen Fineman, 'On Being Positive: Concerns and Counterpoints,' Academy of Management Review 31(2), 270-291 (2006). Abstract read. Critiques the positive turn in organizational theorizing; the abstract does not name Cameron." }
claims:
  - { claim: "The Ross page lists him as Professor Emeritus of Management and Organizations.", source: ross-cameron, location: "page header", excerpt: "Professor Emeritus of Management and Organizations", read: full-text }
  - { claim: "The Ross bio names him William Russell Kelly Professor of Management and Organizations in the Ross School of Business.", source: ross-cameron, location: "bio, paragraph 1", excerpt: "William Russell Kelly Professor of Management and Organizations in the Ross School of Business", read: full-text }
  - { claim: "He is also Professor of Higher Education in the School of Education.", source: ross-cameron, location: "bio, paragraph 1", excerpt: "Professor of Higher Education in the School of Education", read: full-text }
  - { claim: "He earned a BS in sociology from Brigham Young University in 1970.", source: cameron-cv, location: "Education", excerpt: "B.S. 1970 - Brigham Young University (Sociology)", read: full-text }
  - { claim: "He earned an MS in social psychology from Brigham Young University in 1971.", source: cameron-cv, location: "Education", excerpt: "M.S. 1971 - Brigham Young University (Social Psychology)", read: full-text }
  - { claim: "He earned an MA in 1976 and a PhD in 1978 in administrative sciences from Yale University.", source: cameron-cv, location: "Education", excerpt: "Ph.D. 1978 - Yale University (Administrative Sciences)", read: full-text }
  - { claim: "He worked at Ricks College from 1971 to 1974.", source: cameron-cv, location: "Academic positions", excerpt: "1971 – 1974 Ricks College, Rexburg, Idaho", read: full-text }
  - { claim: "He was at the University of Wisconsin Graduate School of Business from 1978 to 1981.", source: cameron-cv, location: "Academic positions", excerpt: "1978 – 1981 Graduate School of Business University of Wisconsin", read: full-text }
  - { claim: "He was at the National Center for Higher Education Management Systems from 1981 to 1984.", source: cameron-cv, location: "Academic positions", excerpt: "1981 – 1984 National Center for Higher Education Management Systems, Boulder, Colorado", read: full-text }
  - { claim: "He was at the University of Michigan School of Business Administration from 1984 to 1995.", source: cameron-cv, location: "Academic positions", excerpt: "1984 – 1995 School of Business Administration University of Michigan", read: full-text }
  - { claim: "He was at the Marriott School of Management, Brigham Young University, from 1995 to 1998.", source: cameron-cv, location: "Academic positions", excerpt: "1995 – 1998 Marriott School of Management Brigham Young University", read: full-text }
  - { claim: "He was at the Weatherhead School of Management, Case Western Reserve University, from 1998 to 2001.", source: cameron-cv, location: "Academic positions", excerpt: "1998 – 2001 Weatherhead School of Management Case Western Reserve University", read: full-text }
  - { claim: "He has served as dean of the Weatherhead School of Management.", source: ross-cameron, location: "bio", excerpt: "has served as Dean at the Weatherhead School of Management at Case Western Reserve University", read: full-text }
  - { claim: "The CV lists him at the Ross School of Business from 2001 to the present.", source: cameron-cv, location: "Academic positions", excerpt: "2001 – present Steven M. Ross School of Business University of Michigan", read: full-text }
  - { claim: "He co-founded the Center for Positive Organizations at the University of Michigan.", source: positiveorgs-cameron, location: "bio", excerpt: "He is a co-founder of the Center for Positive Organizations at the University of Michigan.", read: full-text }
  - { claim: "With David Whetten he published Organizational Effectiveness: A Comparison of Multiple Models in 1983.", source: cameron-cv, location: "Books", excerpt: "Kim S. Cameron and David A. Whetten (1983) Organizational Effectiveness: A Comparison of Multiple Models.", read: full-text }
  - { claim: "With Robert Quinn he wrote Diagnosing and Changing Organizational Culture, based on the competing values framework; the CV lists the third edition (2011).", source: cameron-cv, location: "Books", excerpt: "Diagnosing and Changing Organizational Culture: Based on the Competing Values Framework", read: full-text }
  - { claim: "With Jane Dutton and Robert Quinn he published Positive Organizational Scholarship in 2003.", source: cameron-cv, location: "Books", excerpt: "Kim S. Cameron, Jane E. Dutton, and Robert E. Quinn (2003) Positive Organizational Scholarship.", read: full-text }
  - { claim: "The Ross page lists Developing Management Skills, written with David Whetten.", source: ross-cameron, location: "selected books", excerpt: "Developing Management Skills", read: full-text }
  - { claim: "His current research focuses on virtuousness in and of organizations.", source: ross-cameron, location: "bio", excerpt: "His current research focuses on virtuousness in and of organizations", read: full-text }
  - { claim: "Bright and Lavine list his contributions as organizational effectiveness, decline and downsizing, culture and the competing values framework, paradox, virtuousness, and positive organizational scholarship.", source: bright-lavine-2021, location: "abstract", excerpt: "organizational decline and downsizing, organizational culture and the competing values framework,", read: abstract }
  - { claim: "Bright and Lavine say his contributions have shaped the field of organizational change.", source: bright-lavine-2021, location: "abstract", excerpt: "he has generated several influential contributions that have shaped the field of organizational change.", read: abstract }
  - { claim: "Cameron, Bright, and Caza examined relationships between virtuousness and performance in 18 organizations.", source: cameron-bright-caza-2004, location: "abstract", excerpt: "the relationships between virtuousness and performance in 18 organizations are empirically examined.", read: abstract }
  - { claim: "They found significant relationships between virtuousness and both perceived and objective performance measures.", source: cameron-bright-caza-2004, location: "abstract", excerpt: "Significant relationships between virtuousness and both perceived and objective measures of organizational performance were found.", read: abstract }
  - { claim: "Cameron (2008) says the concept positive has created controversy and confusion in organizational studies.", source: cameron-2008, location: "abstract", excerpt: "has created a great deal of controversy and confusion in organizational studies", read: abstract }
  - { claim: "Fineman (2006) critiqued the positive neohumanistic turn in organizational theorizing.", source: fineman-2006, location: "abstract", excerpt: "the positive neohumanisitic turn in organizational theorizing", read: abstract }
  - { claim: "Fineman proposed how positive scholarship could be reconfigured in light of his critique.", source: fineman-2006, location: "abstract", excerpt: "how positive scholarship could be reconfigured in light of the present critique", read: abstract }
  - { claim: "He was elected a Fellow of the Academy of Management in 2003.", source: cameron-cv, location: "Awards and honors", excerpt: "2003 Elected Fellow, Academy of Management", read: full-text }
  - { claim: "He received the David L. Bradford Outstanding Educator Award from the Organizational Behavior Teaching Society in 1992.", source: cameron-cv, location: "Awards and honors", excerpt: "1992 David L. Bradford Outstanding Educator Award, Organizational Behavior Teaching Society", read: full-text }
  - { claim: "He was a Fulbright Distinguished Scholar in Brazil in 1984.", source: cameron-cv, location: "Awards and honors", excerpt: "1984 Fulbright Distinguished Scholar, Brazil", read: full-text }
  - { claim: "He received the 2010 Trailblazer Award of the Academy of Management's Organizational and Management Theory Division.", source: cameron-cv, location: "Awards and honors", excerpt: "2010 Trailblazer Award, Organizational and Management Theory Division, Academy of Management", read: full-text }
---

## Scope plan

Who: Kim S. Cameron, organizational scholar at the University of Michigan Ross School, associated with the competing values framework and positive organizational scholarship. Probably living; the researcher must run the living-person check and use only public professional facts. Do not record family, health, or contact details.

Public sources to confirm life facts: the Ross School faculty page, his CV on that page, publisher author pages, and university news pages. Birth year may be unavailable; if not sourced, leave it a gap.

Leads (unverified): Quinn and Rohrbaugh 1983 on competing values (person:robert-quinn exists here); Cameron and Quinn, "Diagnosing and Changing Organizational Culture" (1999); Cameron, Dutton, and Quinn (eds.), "Positive Organizational Scholarship" (2003); Cameron, "Positive Leadership" (2008); his work on organizational effectiveness and downsizing in the 1980s; Cameron and Whetten on effectiveness (1983). Critique leads: reviews or critiques of the Organizational Culture Assessment Instrument and of positive organizational scholarship (for example Fineman 2006, unverified).

Neighbors: Robert Quinn, Jane Dutton, Martin Seligman, Edgar Schein.

Queries: Kim Cameron University of Michigan Ross faculty profile; Cameron Quinn competing values book Crossref; "Positive Organizational Scholarship" Cameron Dutton Quinn; Cameron Whetten organizational effectiveness; Fineman positive organizational scholarship critique; Cameron downsizing effectiveness. Use OpenAlex, Crossref, Google Scholar, university pages.

## Sourced life facts

Cameron is treated as living. The Ross page lists him as Professor Emeritus of Management and Organizations in its header, while the bio on the same page names him William Russell Kelly Professor of Management and Organizations and Professor of Higher Education in the School of Education [ross-cameron]. His CV lists the Ross School from 2001 to the present [cameron-cv]. No source opened gives a birth year or birthplace, and none is sought beyond public professional sources, under the living-persons policy. The CV includes contact details, which are not recorded.

## Education and training

His CV lists a BS in sociology (1970) and an MS in social psychology (1971) from Brigham Young University, and an MA (1976) and PhD (1978) in administrative sciences from Yale University [cameron-cv]. The Ross page gives the same Yale degrees and years [ross-cameron]. No source opened names his doctoral adviser or dissertation.

## Career and affiliations

His CV lists these posts: Ricks College, Rexburg, Idaho (1971-1974); Graduate School of Business, University of Wisconsin (1978-1981); National Center for Higher Education Management Systems, Boulder, Colorado (1981-1984); School of Business Administration, University of Michigan (1984-1995); Marriott School of Management, Brigham Young University (1995-1998); Weatherhead School of Management, Case Western Reserve University (1998-2001); and the Ross School of Business from 2001 [cameron-cv]. The Ross page says he served as dean of the Weatherhead School [ross-cameron]. He co-founded the Center for Positive Organizations at the University of Michigan [positiveorgs-cameron]. The CV does not state his rank in each post, and no opened source gives the year the center was founded.

## Teachers, collaborators, and students

His co-authors on books include David Whetten (Organizational Effectiveness, 1983; Developing Management Skills), Robert Quinn (Diagnosing and Changing Organizational Culture), and Jane Dutton and Robert Quinn (Positive Organizational Scholarship, 2003) [cameron-cv] [ross-cameron]. David Bright and Arran Caza co-wrote the 2004 virtuousness study [cameron-bright-caza-2004]. Bright later co-wrote the handbook chapter on Cameron [bright-lavine-2021]. No source opened names his teachers or his doctoral students.

## Contributions

Bright and Lavine list his contributions as organizational effectiveness, organizational decline and downsizing, organizational culture and the competing values framework, organizational paradox, organizational virtuousness, and positive organizational scholarship, and say they have shaped the field of organizational change [bright-lavine-2021]. Effectiveness: with Whetten he published Organizational Effectiveness: A Comparison of Multiple Models (1983) [cameron-cv]. Culture: with Quinn he wrote Diagnosing and Changing Organizational Culture, based on the competing values framework; the CV lists the third edition (2011), and no opened source gives the first edition's year [cameron-cv]. Positive organizational scholarship: with Dutton and Quinn he published Positive Organizational Scholarship (2003) [cameron-cv]. Virtuousness: with Bright and Caza he examined virtuousness and performance in 18 organizations and found significant relationships with both perceived and objective performance measures [cameron-bright-caza-2004]. The Ross page says his current research focuses on virtuousness in and of organizations [ross-cameron].

## Reception and critique

Bright and Lavine describe his contributions as shaping the field of organizational change [bright-lavine-2021]; Bright is a former co-author, so the chapter is not independent. His CV lists election as a Fellow of the Academy of Management (2003), a Fulbright Distinguished Scholar post in Brazil (1984), the Organizational Behavior Teaching Society's David L. Bradford Outstanding Educator Award (1992), and the 2010 Trailblazer Award of the Academy of Management's Organizational and Management Theory Division [cameron-cv]. Critique: Fineman (2006) questioned the positive neohumanistic turn in organizational theorizing and proposed how positive scholarship could be reconfigured [fineman-2006]. Fineman's abstract does not name Cameron; it addresses the field he co-founded. Cameron himself wrote in 2008 that the concept "positive" had created controversy and confusion in organizational studies [cameron-2008]. No critique of the Organizational Culture Assessment Instrument was opened.

## Open questions

- Birth year and place (not sought beyond public professional sources).
- First edition year of Diagnosing and Changing Organizational Culture.
- Year the Center for Positive Organizations was founded.
- His rank in each academic post, and the years of his Weatherhead deanship.
- Published critiques of the competing values framework or the culture instrument that name him.

## Proposed links and relations

- related: person:robert-quinn, co-author [cameron-cv]; concept:organizational-effectiveness [cameron-cv] [bright-lavine-2021]; concept:organizational-culture [cameron-cv]; model:competing-values-framework (planned) [bright-lavine-2021]; concept:positive-organizational-scholarship (planned) [cameron-cv].
- known_for: concept:organizational-effectiveness [bright-lavine-2021].
- affiliations: none as entries; the Center for Positive Organizations and Ross School have no entries.

## Living-person check

Cameron is treated as living. The Ross and Center for Positive Organizations pages describe him in the present tense, and his CV lists his Ross post to the present [ross-cameron] [positiveorgs-cameron] [cameron-cv]. The entry uses only professional facts: titles, degrees, positions, books, awards, and published work. It omits contact details from the CV, any personal or family details, and any birth year, which no source opened gives.
