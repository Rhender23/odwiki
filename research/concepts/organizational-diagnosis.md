---
id: concept:organizational-diagnosis
kind: concept
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-03
searches:
  - { where: OpenAlex, query: "title.search: organizational diagnosis, sorted by citations", note: "Most hits are medical. Relevant: Weisbord 1976; Lawrence and Lorsch 1969 (no DOI); Harrison 2004/2005." }
  - { where: OpenAlex, query: "title.search: \"organizational diagnosis\", 1900-1975, oldest first", note: "Earliest title match is 1968 (Human Organization). Titles only; used to frame the word-history search, not as evidence of first use." }
  - { where: web search, query: "Weisbord 1976 \"Organizational diagnosis: Six places to look for trouble with or without a theory\" pdf", note: "Full text found on a University of Colorado course page." }
  - { where: web search, query: "Harrison \"Diagnosing Organizations\" Sage sample chapter pdf \"organizational diagnosis\" definition", note: "Sage India page links a sample of chapter 1." }
  - { where: OpenAlex and web search, query: "Bushe Marshak 2009 Revisioning Organization Development diagnostic dialogic", note: "Abstract via OpenAlex; full text on a third-party resource library." }
  - { where: web search, query: "Levinson 1972 \"Organizational Diagnosis\" Harvard University Press review clinical", note: "Found APA pages for Levinson's 2002 Organizational Assessment, the updated version." }
  - { where: OpenAlex, query: "works/doi:10.1177/014920639201800306 (Burke and Litwin 1992)", note: "Abstract read." }
  - { where: OpenAlex, query: "works/doi:10.1016/0090-2616(80)90039-X (Nadler and Tushman 1980)", note: "No abstract; no open full text found. Not used." }
  - { where: OpenAlex, query: "works/doi:10.1037/0735-7028.11.3.459 (Alderfer 1980)", note: "Abstract read; record may be truncated at the end." }
  - { where: web search, query: "\"organizational diagnosis\" medical metaphor origin term history organization development critique", note: "No source on the origin of the term found; Wikipedia's Organizational diagnostics page opened and found unhelpful." }
sources_read:
  - { id: weisbord-1976, tier: primary, read: full-text, note: "Weisbord's Six-Box article, Group & Organization Studies 1(4), 430-447. A practitioner's model written for consultants and managers. Read in full from a course-page PDF." }
  - { id: harrison-2005, tier: secondary, read: excerpt, note: "Michael I. Harrison, Diagnosing Organizations: Methods, Models, and Processes, 3rd ed., Sage, Applied Social Research Methods Series vol. 8. Chapter 1 sample read in full from the publisher's site; the rest of the book not read. Sage's page lists September 2004; the author's own bio cites 2005. A standard methods text; balanced, written from applied social research." }
  - { id: alderfer-1980, tier: primary, read: abstract, note: "Clayton Alderfer, Professional Psychology 11(3), 459-468. Abstract read from the OpenAlex inverted index; word order in one sentence is uncertain and the abstract may be cut off at the end. Only clearly reconstructed sentences used." }
  - { id: levinson-2002, tier: primary, read: excerpt, note: "APA publisher page for Harry Levinson's Organizational Assessment (2002): description and table of contents. Promotional; used for what the book covers and its stated relation to his earlier Organizational Diagnosis." }
  - { id: burke-litwin-1992, tier: primary, read: abstract, note: "Burke and Litwin, Journal of Management 18(3), 523-545. Abstract read from OpenAlex. Peer-reviewed." }
  - { id: bushe-marshak-2009, tier: secondary, read: full-text, critical: true, note: "Bushe and Marshak, Journal of Applied Behavioral Science 45(3), 348-368. Full text read from a copy on a third-party resource library. Argues that dialogic OD rejects key assumptions of diagnosis-based OD. The authors advocate dialogic OD, so the critique has a stake." }
claims:
  - { claim: "Harrison: in organizational diagnosis, consultants, researchers, or managers use conceptual models and applied research methods to assess an organization's current state.", source: harrison-2005, location: "ch. 1, p. 1", excerpt: "In organizational diagnosis, consultants, researchers, or managers use conceptual models and applied research methods", read: excerpt }
  - { claim: "The aim is to find ways to solve problems, meet challenges, or improve performance.", source: harrison-2005, location: "ch. 1, p. 1", excerpt: "to assess an organization's current state and discover ways to solve problems, meet challenges, or enhance performance.", read: excerpt }
  - { claim: "Diagnostic practice draws on ideas and techniques from many disciplines.", source: harrison-2005, location: "ch. 1, p. 1", excerpt: "Diagnostic practice applies ideas and techniques from a diverse range of disciplines", read: excerpt }
  - { claim: "Diagnostic studies typically have several phases: entry, contracting, study design, data gathering, analysis, and feedback.", source: harrison-2005, location: "ch. 1, p. 11", excerpt: "Diagnostic studies typically include several distinct phases", read: excerpt }
  - { claim: "Diagnosis resembles evaluation research but looks at a broader range of effectiveness indicators.", source: harrison-2005, location: "ch. 1, p. 10", excerpt: "often examine a broader spectrum of indicators of organizational effectiveness", read: excerpt }
  - { claim: "Diagnosis differs from nonapplied academic research on organizations.", source: harrison-2005, location: "ch. 1, p. 11", excerpt: "differs substantially from nonapplied, academic research on organizations", read: excerpt }
  - { claim: "Members can diagnose their own organization without a professional consultant.", source: harrison-2005, location: "ch. 1, p. 9", excerpt: "Members of an organization can conduct a self-diagnosis without the aid of a professional consultant", read: excerpt }
  - { claim: "Harrison says diagnosis plays a role in both OD projects and business-oriented change management projects.", source: harrison-2005, location: "ch. 1, p. 5", excerpt: "Diagnosis plays a role in both organization development (OD) projects and business-oriented change management projects.", read: excerpt }
  - { claim: "Harrison says diagnosis differs from academic research in its emphasis on results immediately useful to members of a client organization.", source: harrison-2005, location: "ch. 1, p. 11", excerpt: "in its emphasis on obtaining results that will be immediately useful to members of a client organization", read: excerpt }
  - { claim: "Harrison says diagnosis has more in common with evaluation research.", source: harrison-2005, location: "ch. 1, p. 10", excerpt: "Diagnosis has more in common with evaluation research", read: excerpt }
  - { claim: "Harrison describes OD as including action research and planned change.", source: harrison-2005, location: "ch. 1, p. 5", excerpt: "includes action research and planned change", read: excerpt }
  - { claim: "In sharp-image diagnosis, the practitioner uses theoretical frames as orienting devices.", source: harrison-2005, location: "ch. 1, p. 15", excerpt: "the practitioner uses one or more theoretical frames as orienting devices", read: excerpt }
  - { claim: "Harrison warns that client-centered diagnosis can reduce the prospects for change.", source: harrison-2005, location: "ch. 1, p. 14", excerpt: "may actually reduce the prospects for organizational change", read: excerpt }
  - { claim: "Weisbord's 1976 article presents a practice theory for diagnosing organizations.", source: weisbord-1976, location: "p. 430", excerpt: "This article presents a practice theory for diagnosing organizations", read: full-text }
  - { claim: "His six boxes are purposes, structure, relationships, rewards, leadership, and helpful mechanisms.", source: weisbord-1976, location: "p. 430", excerpt: "purposes; structure ; relationships; rewards; leadership; and helpful mechanisms", read: full-text }
  - { claim: "Weisbord gave diagnosis the aim of finding systematically what an organization's strengths and weaknesses are.", source: weisbord-1976, location: "p. 435", excerpt: "to find out systematically what its strengths and weaknesses are.", read: full-text }
  - { claim: "Weisbord looked for gaps between what is and what ought to be.", source: weisbord-1976, location: "p. 435", excerpt: "the gaps in the organization between 'what is' and 'what ought to be.'", read: full-text }
  - { claim: "Weisbord distinguished the formal system on paper from the informal system.", source: weisbord-1976, location: "p. 434", excerpt: "the formal system that exists on paper and the informal system", read: full-text }
  - { claim: "Weisbord treated the organization as an input-output system that transforms resources into goods or services.", source: weisbord-1976, location: "pp. 433-434", excerpt: "an input-output system, whose function is to transform resources into goods or services", read: full-text }
  - { claim: "Weisbord defined the environment as forces hard to control from inside that demand a response.", source: weisbord-1976, location: "p. 433", excerpt: "Environment means forces difficult to control from inside that demand a response", read: full-text }
  - { claim: "Weisbord recommended observation, interviews, and questionnaires as ways to collect data.", source: weisbord-1976, location: "p. 435", excerpt: "Use standard questionnaires or design your own.", read: full-text }
  - { claim: "Weisbord said his labels let consultants apply whatever theories they know.", source: weisbord-1976, location: "p. 431", excerpt: "The labels allow consultants to apply whatever theories they know", read: full-text }
  - { claim: "Weisbord drew on Lawrence and Lorsch's comparison of high- and low-performing businesses.", source: weisbord-1976, location: "p. 433", excerpt: "Lawrence and Lorsch (1967) compared high- and low-performance businesses", read: full-text }
  - { claim: "Alderfer: the purpose of organizational diagnosis is to establish a widely shared understanding of a system.", source: alderfer-1980, location: "abstract", excerpt: "The purpose of organizational diagnosis is to establish the widely shared understanding of a system", read: abstract }
  - { claim: "Alderfer: based on that understanding, diagnosis determines whether change is desirable.", source: alderfer-1980, location: "abstract", excerpt: "and, based on that understanding, to determine whether change is desirable.", read: abstract }
  - { claim: "Alderfer treats diagnosis as a recursive process.", source: alderfer-1980, location: "abstract", excerpt: "Organizational diagnosis is considered as a recursive process.", read: abstract }
  - { claim: "Alderfer's article covers entry, data collection, and feedback.", source: alderfer-1980, location: "abstract", excerpt: "The topics considered in this article include entry, data collection, and feedback.", read: abstract }
  - { claim: "Levinson's Organizational Assessment (2002) is an updated version of his classic Organizational Diagnosis, in print for 23 years.", source: levinson-2002, location: "publisher description", excerpt: "Organizational Diagnosis, which was in print for 23 years.", read: excerpt }
  - { claim: "Levinson's guide describes symptoms of the ailing organization.", source: levinson-2002, location: "publisher description", excerpt: "what symptoms of the ailing organization to look for and how to analyze the resulting data.", read: excerpt }
  - { claim: "Levinson uses an open systems approach to diagnosis.", source: levinson-2002, location: "publisher description", excerpt: "Using an \"open systems\" approach to diagnosis, Levinson teaches his readers how to apply this technique", read: excerpt }
  - { claim: "Levinson's process covers an agreement with the organization, then data gathering, classification, interpretation, and presentation.", source: levinson-2002, location: "publisher description", excerpt: "as well as data gathering, classification, interpretation, and presentation.", read: excerpt }
  - { claim: "Levinson's guide applies to businesses, hospitals, schools, or churches.", source: levinson-2002, location: "publisher description", excerpt: "to the problems of any malfunctioning organization-be it a business, hospital, school or church.", read: excerpt }
  - { claim: "Burke and Litwin went beyond description to propose causal links between factors.", source: burke-litwin-1992, location: "abstract", excerpt: "The authors go beyond description and suggest causal linkages", read: abstract }
  - { claim: "In their model, transformational change responds to the external environment and affects mission and strategy, leadership, and culture.", source: burke-litwin-1992, location: "abstract", excerpt: "Transformational change occurs as a response to the external environment", read: abstract }
  - { claim: "Bushe and Marshak define diagnosis as gathering data to compare a team or organization against a prescriptive model.", source: bushe-marshak-2009, location: "p. 351", excerpt: "the attempt to gather data to compare a given team or organization against a prescriptive model", read: full-text }
  - { claim: "Classical OD, they argue, presumes an objective, discernible reality.", source: bushe-marshak-2009, location: "p. 350", excerpt: "presumes the existence of an objective, discernable reality", read: full-text }
  - { claim: "They read Lewin's dictum as meaning that research about the system should come before attempts to change it.", source: bushe-marshak-2009, location: "p. 350", excerpt: "empirical research about the system should precede attempts to change it", read: full-text }
  - { claim: "They list survey feedback among methods that fit diagnostic assumptions.", source: bushe-marshak-2009, location: "p. 351", excerpt: "Survey feedback", read: full-text }
  - { claim: "Dialogic approaches will not attempt to diagnose systems.", source: bushe-marshak-2009, location: "p. 364", excerpt: "will not attempt to diagnose systems", read: full-text }
  - { claim: "A problem-centered diagnosis can make members more wary and more resistant to change.", source: bushe-marshak-2009, location: "p. 354", excerpt: "more wary and ultimately more resistant to change", read: full-text }
  - { claim: "Under fast change, data collection and diagnosis can be difficult or irrelevant.", source: bushe-marshak-2009, location: "p. 354", excerpt: "difficult or irrelevant", read: full-text }
  - { claim: "They call for research on the conditions under which Diagnostic OD is most appropriate.", source: bushe-marshak-2009, location: "p. 365", excerpt: "under what conditions Diagnostic OD is most appropriate", read: full-text }
working_definition: "Organizational diagnosis is the structured assessment of an organization's or unit's current functioning, in which consultants, managers, or members collect data about it and interpret the data against a conceptual model to find strengths and weaknesses and ways to solve problems or improve performance."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
---

## Scope plan

Concept and practice in organization development: systematic collection and analysis of data about an organization to find problems and their causes before and during change. Aliases: organizational assessment, organization diagnosis, organizational analysis, diagnostic phase, "diagnostic model."

Leads (unverified): Weisbord, "Organizational diagnosis: six places to look for trouble with or without a theory," Group & Organization Studies, 1976 (a Colorado-hosted PDF appeared in search results; not opened); Levinson, Organizational Diagnosis (Harvard, 1972); Harrison, "Diagnosing organization climate and culture," 1970s; Nadler and Tushman congruence model (1977 and 1980 articles); Beckhard and Harris on the "organizational diagnosis" step; Tichy on diagnosis; Burke and Litwin 1992 causal model; Lewin and action research (Collier 1945, Lewin 1946) for the underlying data-feedback cycle; Mann and the survey-feedback tradition at Michigan.

Reviews and critiques: Burke on models of diagnosis; Cummings and Worley textbook chapter; Alvesson and Sveningsson-style critiques of consultant diagnosis; Bushe and Marshak on dialogic OD challenging diagnosis-first models.

Neighbors: needs assessment, survey feedback, organizational audit, evaluation, action research, appreciative inquiry.

Roots to check: medical diagnosis metaphor; open systems theory.

Queries: "organizational diagnosis" Levinson 1972; Weisbord "six places to look"; Burke Litwin 1992; "diagnostic models" organization development review; "dialogic organization development" diagnosis. Use OpenAlex, Crossref, SAGE and Wiley publisher pages.

## Definitions compared

Harrison: diagnosis is a practice in which "consultants, researchers, or managers use conceptual models and applied research methods" to assess an organization's current state and find ways to solve problems, meet challenges, or improve performance [harrison-2005]. Kind of thing: an applied assessment practice. Applies to: organizations and their units. Essential features: conceptual models, applied research methods, focus on the current state, practical aim. Dimensions: process (phases from entry to feedback) and content (the models used). Stability: an activity, repeated as needed.

Weisbord: no formal definition; he offers "a practice theory for diagnosing organizations" and says the purpose is to find out systematically what the organization's strengths and weaknesses are, looking for gaps between "what is" and "what ought to be" [weisbord-1976]. Kind: a practice guided by a framework. Applies to: whole organizations in an environment. Features: six areas, formal and informal systems, comparison with a desired state. Dimensions: the six boxes plus environment.

Alderfer: "The purpose of organizational diagnosis is to establish the widely shared understanding of a system" and, from that, to decide whether change is desirable; diagnosis is "a recursive process" covering entry, data collection, and feedback [alderfer-1980]. Kind: a methodology and process. Applies to: a client system. Features: shared understanding, recursion, a decision about change. This definition is partly by purpose.

Levinson (publisher description of the 2002 book, not Levinson's own words): the guide covers "symptoms of the ailing organization," using an open systems approach; the process runs from an agreement with the organization through data gathering, classification, interpretation, and presentation [levinson-2002]. Kind: a clinical-style assessment. Applies to: any organization, from businesses to churches. Features: medical framing, open systems, a staged outline.

Bushe and Marshak: diagnosis is "the attempt to gather data to compare a given team or organization against a prescriptive model" [bushe-marshak-2009]. Kind: a data-gathering activity. Applies to: teams and organizations. Features: data, comparison with a prescriptive model. This is the narrowest definition and is written by critics.

Working definition: Organizational diagnosis is the structured assessment of an organization's or unit's current functioning, in which consultants, managers, or members collect data about it and interpret the data against a conceptual model to find strengths and weaknesses and ways to solve problems or improve performance.

Tests. Not circular: it uses "assessment," "data," and "model," not "diagnosis" or "diagnose." Not defined by causes or effects: it names what the activity consists of (collecting and interpreting data against a model), not what produces it or what change it yields; "to find" states what the interpretation looks for, not an outcome of the activity. Positive: it says what the thing is. Not too broad: "organization's or unit's current functioning" excludes individual assessment; "against a conceptual model" and "current functioning" separate it from academic research, which Harrison says differs, and from program evaluation, which focuses on specific programs [harrison-2005]. Not too narrow: it covers consultant-led, manager-led, and self-diagnosis [harrison-2005], strengths as well as problems [weisbord-1976], and any model (Six-Box, open systems, causal models).

## Word history

Not found: no source opened names who coined "organizational diagnosis" or when it was first used. An OpenAlex title search found the phrase in a 1968 Human Organization title and in Lawrence and Lorsch's 1969 book title Developing Organizations: Diagnosis and Action; these are catalog records and do not establish first use. The medical sense of "diagnosis" is visible in Levinson, whose guide describes looking for "symptoms of the ailing organization" and assessing organizational health [levinson-2002]. No source opened traces the borrowing from medicine or names who carried it over. Levinson retitled his updated book Organizational Assessment, showing "assessment" as a later near-synonym [levinson-2002]. Harrison notes that diagnosis does not refer to other forms of assessment designed to evaluate specific programs [harrison-2005].

## Intellectual lineage

Bushe and Marshak discuss Kurt Lewin's action research. They read "no research without action" as meaning that empirical research about the system should precede attempts to change it, and they call classical action research a data-based change method [bushe-marshak-2009]. Both Weisbord and Levinson use open systems ideas: Weisbord treats the organization as an input-output system inside an environment [weisbord-1976], and Levinson uses an "open systems" approach [levinson-2002]. Weisbord also draws on Lawrence and Lorsch's comparisons of high- and low-performing firms, McGregor's Theory Y, and Herzberg, among others [weisbord-1976]. Harrison says diagnostic practice draws on many disciplines [harrison-2005].

## Historical context

Harrison places diagnosis within Organization Development, which "includes action research and planned change," and within business-oriented change management [harrison-2005]. Bushe and Marshak describe the original form of OD as one with a strong positivist orientation, in which the organization is examined before remedies are prescribed [bushe-marshak-2009]. Weisbord wrote in 1976 for consultants and managers who needed a view of the organization "simple enough, and complete enough" to act on [weisbord-1976]. Levinson's original Organizational Diagnosis was in print for 23 years before its 2002 update [levinson-2002]; the original year was not read in a source this session. No source opened dates the start of diagnosis as an OD practice.

## Development over time

Works read, in order: Weisbord (1976) gave a six-area framework usable "with or without a theory" [weisbord-1976]. Alderfer (1980) set out a methodology of entry, data collection, and feedback, treated as a recursive process [alderfer-1980]. Burke and Litwin (1992) went beyond description to propose causal links: transformational factors respond to the environment and affect mission and strategy, leadership, and culture; transactional factors include structure, systems, management practices, and climate [burke-litwin-1992]. Levinson (2002) updated his earlier book with a full assessment outline [levinson-2002]. Harrison's third edition covers techniques for gathering and analyzing data and models of designs, practices, fits, and politics [harrison-2005]. Bushe and Marshak (2009) named "Diagnostic OD" to contrast it with dialogic forms [bushe-marshak-2009].

## Scope and boundaries

Diagnosis applies to whole organizations and their units, in any sector: Levinson names businesses, hospitals, schools, and churches [levinson-2002]. Consultants, researchers, managers, or members may carry it out, including self-diagnosis without a consultant [harrison-2005]. It looks at strengths as well as weaknesses [weisbord-1976]. Harrison distinguishes it from nonapplied academic research by its emphasis on results immediately useful to members of a client organization, and from program evaluation, which focuses on specific programs and allocation of funds [harrison-2005]. Bushe and Marshak argue that diagnosis may be "difficult or irrelevant" when change is fast [bushe-marshak-2009].

## Neighboring concepts

Diagnostic OD: a form of OD built on diagnosis; Bushe and Marshak use the term for practice that gathers data and compares the organization with a prescriptive model before intervening [bushe-marshak-2009]. Organizational diagnosis is the activity; Diagnostic OD is the broader approach. Survey feedback: Bushe and Marshak list it among methods that fit diagnostic assumptions [bushe-marshak-2009]; it is one way to gather and return diagnostic data. Evaluation research: Harrison says diagnosis has more in common with evaluation research than with academic research but examines a broader range of effectiveness indicators [harrison-2005]. Organizational assessment: Levinson's later title for the same work [levinson-2002]. Action research: the cycle of data, feedback, and action in which diagnosis is a step [bushe-marshak-2009] [harrison-2005].

## Theoretical fit

Diagnosis fits open systems theory: Weisbord treats the organization as an input-output system responding to its environment [weisbord-1976], and Levinson uses an open systems approach [levinson-2002]. It also assumes that a model can describe how an organization should work; Weisbord looks for gaps between "what is" and "what ought to be" [weisbord-1976], and Bushe and Marshak say diagnosis compares the organization against a prescriptive model [bushe-marshak-2009]. Bushe and Marshak argue it rests on a positivist assumption that an objective, discernible reality exists to be measured [bushe-marshak-2009].

## Mechanism, measurement, and practice

Harrison lists the phases of a diagnostic study: entry, contracting, study design, data gathering, analysis, and feedback; they can overlap [harrison-2005]. Alderfer covers entry, data collection, and feedback and calls the process recursive [alderfer-1980]. Levinson's outline runs from an agreement with the organization through data gathering, classification, interpretation, and presentation [levinson-2002]. Data methods include observing people at work, interviewing, and using standard or custom questionnaires [weisbord-1976]. Models guide what to look at: Weisbord's six boxes [weisbord-1976], Burke and Litwin's causal model [burke-litwin-1992], and Harrison's "sharp-image" diagnosis, in which theoretical frames serve as orienting devices [harrison-2005].

## Evidence

Not found: no meta-analysis or systematic review of whether organizational diagnosis improves change outcomes was opened. Burke and Litwin cite theory, research, and practice in support of their model's potential validity, but only the abstract was read, so the strength of that support is unknown [burke-litwin-1992]. Weisbord offers his model as a practice theory, not a tested one [weisbord-1976]. Bushe and Marshak's critique is conceptual, not empirical [bushe-marshak-2009]. Searches for empirical tests of diagnostic models (Nadler and Tushman) found no open text.

## Downstream consequences

Diagnosis gave rise to a family of diagnostic models used in OD, including the Six-Box Model [weisbord-1976] and the Burke-Litwin causal model [burke-litwin-1992]. It shaped textbooks and methods guides such as Harrison's [harrison-2005] and Levinson's assessment outline [levinson-2002]. Its assumptions also provoked a reaction: Bushe and Marshak's account of dialogic OD defines itself partly by not diagnosing systems [bushe-marshak-2009]. No source opened traces the term's spread into everyday management language.

## Debates and critiques

Bushe and Marshak argue that diagnosis rests on positivist assumptions of an objective reality [bushe-marshak-2009]. They say dialogic approaches "will not attempt to diagnose systems," that a problem-centered diagnosis can make members more wary and more resistant to change, and that diagnosis can be difficult or irrelevant under fast change [bushe-marshak-2009]. They do not reject diagnosis outright; they call for work on when Diagnostic OD is most appropriate [bushe-marshak-2009]. Harrison raises a different concern: client-centered diagnosis may reduce the prospects for change, in part by giving opponents more chances to delay [harrison-2005]. Weisbord's "with or without a theory" title reflects a practical view that consultants can apply whatever theory they know [weisbord-1976], while Burke and Litwin argue for models that specify causal links [burke-litwin-1992].

## Open questions

- Who coined "organizational diagnosis" and when it was first used in OD.
- Year and publisher of Levinson's original Organizational Diagnosis (not read).
- Who carried the medical term into organization studies.
- Empirical evidence that diagnosis improves change outcomes.
- Nadler and Tushman's 1980 diagnostic model (no text opened).

## Proposed links and relations

- related: concept:diagnostic-od, concept:dialogic-od, concept:action-research, model:six-box-model, model:burke-litwin-model, method:survey-feedback, concept:open-systems (planned) [weisbord-1976] [bushe-marshak-2009] [levinson-2002].
- Link in text: person:marvin-weisbord, person:clayton-alderfer (planned), person:w-warner-burke (planned), person:george-litwin (planned), person:gervase-bushe, person:robert-marshak, person:kurt-lewin, concept:organization-development, concept:entry-and-contracting (planned), work:organizational-diagnosis-workbook (planned).
- originators: none; no source opened names an originator.
