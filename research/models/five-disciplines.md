---
id: model:five-disciplines
kind: model
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-11
searches:
  - { where: web search, query: "Senge 1990 \"The Leader's New Work: Building Learning Organizations\" Sloan Management Review", note: "Opened the MIT Sloan Review page (truncated, no definitions), a 1996 Senge chapter (no definitions; not used), and a colorado.edu summary (student summary; not used)." }
  - { where: web search, query: "infed Peter Senge and the learning organization five disciplines critique", note: "Opened Smith's infed.org article (full text) and the Wikipedia article on the book. One infed URL failed; the /dir/ copy opened." }
  - { where: OpenAlex, query: "Senge fifth discipline critique", note: "Found Flood (1998), Suarez Litvin (1998), Hansen et al. (2020). Flood's abstract was read on the publisher page via doi.org; Suarez Litvin has no abstract." }
  - { where: web search, query: "Caldwell 2012 \"Systems thinking, organizational change and agency: a practice theory critique of Senge's learning organization\"", note: "Abstract read on the Birkbeck repository; DOI confirmed through OpenAlex." }
  - { where: web search, query: "Senge \"The Leader's New Work\" 1990 pdf \"creative tension\" \"learning organizations\" full text", note: "A ProQuest page showed a partial text; a University of Alberta course page (not used). No full text found." }
  - { where: web search, query: "Senge Sterman 1992 \"Systems thinking and organizational learning\" abstract", note: "RePEc and Scilit records have no abstract. Found Senge's 1992 paper \"You Can't Get There from Here\" in the University at Albany archive with an abstract." }
  - { where: web search, query: "Garvin 1993 \"Building a Learning Organization\" Harvard Business Review Senge", note: "Opened a full-text copy on archive.org and the PSNet citation record for the volume and pages." }
  - { where: web search, query: "\"The fifth discipline : the art and practice of the learning organization\" Senge 1990 Doubleday/Currency catalog record", note: "Opened a Texas A&M catalog record and a 1993 Federal Reserve Bank of Minneapolis review." }
  - { where: web search, query: "Peter Senge MIT Sloan senior lecturer Society for Organizational Learning founding chair biography system dynamics Forrester", note: "Opened the MIT Sloan faculty page. No opened source names Jay Forrester as Senge's teacher." }
  - { where: OpenAlex, query: "\"five disciplines\" Senge empirical survey", note: "Results were mostly theses and small regional journals; no meta-analysis or validated instrument for the five disciplines found." }
sources_read:
  - { id: senge-1992, tier: primary, read: abstract, note: "Peter M. Senge, You Can't Get There from Here: Why Systems Thinking is Inseparable from Learning Organizations, 1992, abstract in the University at Albany archives (System Dynamics Society collection, ua435). The originator's own account; promotes his MIT center." }
  - { id: smith-2001, tier: tertiary, read: full-text, critical: true, note: "Mark K. Smith, Peter Senge and the learning organization, infed.org (The encyclopedia of pedagogy and informal education), first published 2001, last updated August 6, 2025. Quotes Senge (1990) with page references. An educator's encyclopedia; sympathetic overall but raises critiques on evidence, politics, and practice." }
  - { id: flood-1998, tier: secondary, read: abstract, note: "Robert L. Flood, 'Fifth Discipline': Review and Discussion, Systemic Practice and Action Research 11(3), 1998, pp. 259-273. Abstract read on the publisher page. A systems scholar's review; the abstract says it ends with a critique, which was not read." }
  - { id: caldwell-2012, tier: secondary, read: abstract, critical: true, note: "Raymond Caldwell, Systems Thinking, Organizational Change and Agency: A Practice Theory Critique of Senge's Learning Organization, Journal of Change Management 12(2), 2012, pp. 145-164. Abstract read on Birkbeck's repository. A sharp critique from practice theory." }
  - { id: garvin-1993, tier: secondary, read: full-text, critical: true, note: "David A. Garvin, Building a Learning Organization, Harvard Business Review 71(4), 1993, pp. 78-91 (citation from PSNet). Read in a copy on archive.org. Argues earlier accounts lacked operational guidance." }
  - { id: supel-1993, tier: secondary, read: full-text, critical: true, note: "Thomas M. Supel, review of The Fifth Discipline, The Region (Federal Reserve Bank of Minneapolis), June 1, 1993. Favorable practitioner review; notes the book lacks data on non-learning firms." }
  - { id: hansen-et-al-2020, tier: secondary, read: abstract, critical: true, note: "Jens Ørding Hansen, Are Jensen, Nhien Nguyen, The responsible learning organization: Can Senge (1990) teach organizations how to become responsible innovators?, The Learning Organization 27(1), 2020, pp. 65-74. Abstract read through OpenAlex, which gave only a paraphrase; no exact wording captured, so it is not used in the entry." }
  - { id: wikipedia-fifth-discipline, tier: tertiary, read: full-text, note: "Wikipedia, The Fifth Discipline. Thinly referenced (two references). Used only for the second edition year." }
  - { id: mit-sloan-senge, tier: secondary, read: full-text, note: "MIT Sloan School of Management faculty directory page for Peter M. Senge. Institutional self-description; reliable for positions and degrees." }
claims:
  - { claim: "Smith quotes Senge describing learning organizations as organizations where people continually expand their capacity to create the results they truly desire.", source: smith-2001, location: "section on the learning organization (Senge 1990: 3)", excerpt: "organizations where people continually expand their capacity to create the results they truly desire", read: full-text }
  - { claim: "Flood describes the book The Fifth Discipline as Peter Senge's account of the learning organization.", source: flood-1998, location: "abstract", excerpt: "The book Fifth Discipline is Peter Senge's account of the learning organization.", read: abstract }
  - { claim: "The five are personal mastery, mental models, shared vision, team learning, and systems thinking.", source: flood-1998, location: "abstract", excerpt: "personal mastery, mental models, shared vision, team learning, and systems thinking", read: abstract }
  - { claim: "Flood calls systemic thinking the discipline that integrates all five.", source: flood-1998, location: "abstract", excerpt: "Systemic thinking is the discipline that integrates all five disciplines.", read: abstract }
  - { claim: "Garvin reports that Senge suggested five component technologies: systems thinking, personal mastery, mental models, shared vision, and team learning.", source: garvin-1993, location: "opening section", excerpt: "To achieve these ends, Senge suggested the use of five \"component technologies\"", read: full-text }
  - { claim: "Garvin wrote that Senge popularized learning organizations in The Fifth Discipline.", source: garvin-1993, location: "opening section", excerpt: "Peter Senge, who popularized learning organizations in his book The Fifth Discipline", read: full-text }
  - { claim: "In his own words (not a quotation of Senge), Smith describes a discipline as a series of principles and practices that people study, master, and integrate into their lives.", source: smith-2001, location: "section on the disciplines (Smith's wording, no quotation marks or Senge citation)", excerpt: "a series of principles and practices that we study, master and integrate into our lives", read: full-text }
  - { claim: "Smith says the five disciplines can be approached at one of three levels.", source: smith-2001, location: "section on the disciplines", excerpt: "The five disciplines can be approached at one of three levels:", read: full-text }
  - { claim: "Smith calls systemic thinking the conceptual cornerstone of Senge's approach, the fifth discipline.", source: smith-2001, location: "section on systems thinking", excerpt: "Systemic thinking is the conceptual cornerstone ('The Fifth Discipline') of his approach.", read: full-text }
  - { claim: "Systems thinking is the discipline that integrates the others into a coherent body of theory and practice.", source: smith-2001, location: "section on systems thinking (quoting Senge)", excerpt: "the discipline that integrates the others, fusing them into a coherent body of theory and practice", read: full-text }
  - { claim: "Personal mastery is the discipline of continually clarifying and deepening one's personal vision.", source: smith-2001, location: "section on personal mastery (quoting Senge)", excerpt: "the discipline of continually clarifying and deepening our personal vision", read: full-text }
  - { claim: "Mental models are deeply ingrained assumptions, generalizations, or images that influence how people understand the world.", source: smith-2001, location: "section on mental models (quoting Senge)", excerpt: "deeply ingrained assumptions, generalizations, or even pictures and images that influence how we understand the world", read: full-text }
  - { claim: "Building shared vision aims to foster genuine commitment and enrollment rather than compliance.", source: smith-2001, location: "section on building shared vision", excerpt: "foster genuine commitment and enrolment rather than compliance.", read: full-text }
  - { claim: "Team learning is the process of aligning and developing a team's capacities to create the results its members truly desire.", source: smith-2001, location: "section on team learning (quoting Senge)", excerpt: "the process of aligning and developing the capacities of a team to create the results its members truly desire", read: full-text }
  - { claim: "Team learning starts with dialogue.", source: smith-2001, location: "section on team learning", excerpt: "The discipline of team learning starts with 'dialogue'", read: full-text }
  - { claim: "Supel describes systems thinking as seeing interrelationships rather than linear cause-effect chains, the fifth and most important discipline.", source: supel-1993, location: "review", excerpt: "interrelationships rather than linear cause-effect chains", read: full-text }
  - { claim: "Supel stresses distinguishing commitment from compliance in shared vision.", source: supel-1993, location: "review", excerpt: "commitment from compliance", read: full-text }
  - { claim: "Supel notes the absence of data for a representative set of non-learning firms.", source: supel-1993, location: "review", excerpt: "the absence of data for a representative set of non-learning firms", read: full-text }
  - { claim: "Supel judged the odds of the book enduring as a substantive organization paradigm quite high.", source: supel-1993, location: "review", excerpt: "The odds of The Fifth Discipline enduring as a substantive organization paradigm seem quite high.", read: full-text }
  - { claim: "Senge published The Fifth Discipline in 1990.", source: mit-sloan-senge, location: "biography", excerpt: "since publishing his classic text, The Fifth Discipline, in 1990.", read: full-text }
  - { claim: "The book was published by Doubleday Currency.", source: supel-1993, location: "review header", excerpt: "Doubleday Currency", read: full-text }
  - { claim: "A second edition appeared in 2006.", source: wikipedia-fifth-discipline, location: "infobox", excerpt: "1990 (first edition) 2006 (second edition)", read: full-text }
  - { claim: "Senge holds an MS in social systems modeling and a PhD in management from MIT Sloan.", source: mit-sloan-senge, location: "biography", excerpt: "He holds an MS in social systems modeling and a PhD in management from the MIT Sloan School of Management.", read: full-text }
  - { claim: "Senge is a senior lecturer at MIT Sloan and founding chair of the Society for Organizational Learning.", source: mit-sloan-senge, location: "biography", excerpt: "the founding chair of SoL (Society of Organizational Learning), a global network of organizations", read: full-text }
  - { claim: "Senge's 1992 abstract says organizational learning is intrinsically systemic because it deals with changes in thinking and acting.", source: senge-1992, location: "abstract", excerpt: "Organizational learning is intrinsically systemic, because it deals with changes in thinking and acting", read: abstract }
  - { claim: "The 1992 abstract describes the new MIT Center for Organizational Learning as trying to develop a rigorous foundation.", source: senge-1992, location: "abstract", excerpt: "the new Center for Organizational Learning at MIT is attempting to develop a rigorous foundation", read: abstract }
  - { claim: "The center built on past work in organizational learning and system dynamics.", source: senge-1992, location: "abstract", excerpt: "Building on past work in organizational learning and system dynamics", read: abstract }
  - { claim: "Garvin wrote that discussions of learning organizations had often been reverential and utopian.", source: garvin-1993, location: "opening section", excerpt: "Their discussions of learning organizations have often been reverential and utopian", read: full-text }
  - { claim: "Garvin judged the recommendations far too abstract, with too many questions unanswered.", source: garvin-1993, location: "opening section", excerpt: "The recommendations are far too abstract, and too many questions remain unanswered.", read: full-text }
  - { claim: "Garvin defined a learning organization as one skilled at creating, acquiring, and transferring knowledge.", source: garvin-1993, location: "definition section", excerpt: "A learning organization is an organization skilled at creating, acquiring and transferring knowledge", read: full-text }
  - { claim: "Caldwell says Senge did not define the social practices of learning that would realize the ideals of the learning organization.", source: caldwell-2012, location: "abstract", excerpt: "he did not define the social practices of learning that would realise the utopian ideals of the learning organization.", read: abstract }
  - { claim: "Caldwell argues the concept cannot theorize the organizing practices by which learning and change occur.", source: caldwell-2012, location: "abstract", excerpt: "it cannot theorise the organizing practices by which learning and change occurs in organizations.", read: abstract }
  - { claim: "Caldwell argues it is flawed as a practice for dispersing agency, power, knowledge, and autonomy in the workplace.", source: caldwell-2012, location: "abstract", excerpt: "substantively flawed as a practice for increasing the dispersal of human agency, power, knowledge and autonomy within the workplace", read: abstract }
  - { claim: "Caldwell concludes that Senge's concept now faces its final abandonment as a guide to organizational change.", source: caldwell-2012, location: "abstract", excerpt: "Senge's concept of the learning organization now faces its final abandonment", read: abstract }
  - { claim: "Smith writes that there is little concrete evidence on the approach's results.", source: smith-2001, location: "section on assessment", excerpt: "Here we have little concrete evidence to go on.", read: full-text }
  - { claim: "Smith writes that very few organizations come close to the combination of characteristics Senge describes.", source: smith-2001, location: "section on assessment", excerpt: "We can find very few organizations that come close to the combination of characteristics", read: full-text }
  - { claim: "Smith writes that Senge's theory is not fully set in a political or moral framework.", source: smith-2001, location: "section on assessment", excerpt: "his theory is not fully set in a political or moral framework", read: full-text }
working_definition: The five disciplines is a model, set out by Peter Senge in 1990, that names five bodies of principles and practices (personal mastery, mental models, shared vision, team learning, and systems thinking) through which people in an organization build the capacity to learn together, with systems thinking as the discipline that integrates the other four.
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
---


## Scope plan

What it is: Peter Senge's model of five practices (systems thinking, personal mastery, mental models, shared vision, team learning) for a learning organization; field: organizational learning and OD. The target model: the five disciplines.

Aliases: five disciplines of the learning organization, Fifth Discipline model, learning disciplines.

Leads: Senge, "The Fifth Discipline: The Art and Practice of the Learning Organization," Doubleday, 1990 (unverified, but widely cited; confirm in a catalog record); Senge, Kleiner, Roberts, Ross, and Smith, "The Fifth Discipline Fieldbook" (1994, unverified); the 1990 Sloan Management Review article "The Leader's New Work" (unverified). Reviews and critiques: Easterby-Smith, "Disciplines of Organizational Learning" (1997); Garvin's "Building a Learning Organization" (HBR 1993); Jackson on systems thinking critique; Tsang 1997 critique of organizational learning (all unverified).

Neighbors: learning organization (concept already published here), double-loop learning (Argyris and Schon), organizational learning, general systems theory.

Roots: Forrester's system dynamics at MIT, Argyris and Schon, Bohm's dialogue, and possibly Eastern practice; Senge's own acknowledgements will say. Check.

Critique: lack of empirical testing, and the Society for Organizational Learning follow-up.

Queries: Senge 1990 Fifth Discipline Crossref; "five disciplines" Senge definition; Easterby-Smith 1997; Garvin 1993 learning organization; Senge critique empirical; Forrester system dynamics Senge. Use Crossref, OpenAlex, WorldCat, publisher pages.

## Definitions compared

- **Flood (flood-1998, abstract):** the book is "Peter Senge's account of the learning organization"; the five disciplines are personal mastery, mental models, shared vision, team learning, and systems thinking, with systemic thinking integrating all five. Kind: a set of disciplines. Applies to: the organization (as a learning organization) through its members. Essential feature: integration by systems thinking. Stability: not addressed.
- **Garvin (garvin-1993):** Senge's "component technologies" for reaching the learning organization. Kind: technologies or tools. Applies to: the organization. Garvin treats them as abstract and lacking operational guidance.
- **Smith (smith-2001), in his own words:** a discipline is "a series of principles and practices that we study, master and integrate into our lives"; each can be approached at three levels (practices, principles, essences). Kind: lifelong practices. Applies to: individuals, teams, and organizations; personal mastery is individual, team learning is group-level, systems thinking spans the whole. Stability: ongoing; mastery is a process, not a possession.
- **Supel (supel-1993):** the book's disciplines, with systems thinking the "fifth, and most important." Kind: disciplines. Applies to: firms.
- **Wikipedia (wikipedia-fifth-discipline):** "five basic disciplines" or "component technologies," with systems thinking as the cornerstone. Not used for definition beyond the edition year.

All sources agree on the five names and on systems thinking as the integrating discipline. They differ on the kind of thing: disciplines in an account of the learning organization (Flood), technologies (Garvin), or practices of personal and collective development (Smith). They also differ on level: the disciplines act on individuals (personal mastery), groups (team learning), and the organization (shared vision, systems thinking).

Working definition (frontmatter). Tests: not circular (it does not use "discipline" to explain "disciplines" without saying what a discipline is: a body of principles and practices); not defined by effects (it names the capacity to learn together as what the practices build, but defines the model by its five named components, not by claimed results such as performance); positive (it lists what the model contains); not too broad (the five named components and the integrating role of systems thinking exclude Garvin's five learning activities and other learning-organization models); not too narrow (it covers individual, team, and organizational levels and does not tie the model to a single industry or case).

## Word history

The term comes from the title of Senge's 1990 book, The Fifth Discipline: The Art and Practice of the Learning Organization (mit-sloan-senge; supel-1993). A Texas A&M catalog record gives Doubleday, New York, 1990, 424 pages, "A Currency book"; it was opened as a catalog record only and is not cited in the entry. Smith says systemic thinking is the "conceptual cornerstone ('The Fifth Discipline')" of the approach, so "the fifth discipline" names systems thinking, the one that integrates the other four (smith-2001). Garvin used Senge's other label, "component technologies" (garvin-1993). Smith, in his own words (not quoting Senge), describes a discipline as a series of principles and practices that people study, master, and integrate into their lives (smith-2001). Not found: an opened source on where Senge took the word "discipline" from, or an earlier use of the phrase "five disciplines."

## Intellectual lineage

Senge holds an MS in social systems modeling and a PhD in management from MIT Sloan, and the faculty page lists him in the System Dynamics group (mit-sloan-senge). His 1992 abstract says MIT's Center for Organizational Learning built on past work in organizational learning and system dynamics (senge-1992). Smith says team learning starts with dialogue (smith-2001). Not found: an opened source that names Jay Forrester, Chris Argyris, or David Bohm as direct sources of the model.

## Historical context

The book appeared in 1990 (mit-sloan-senge). Senge's 1992 abstract places the work at MIT, where a new Center for Organizational Learning sought a rigorous foundation for the growing interest in learning organizations (senge-1992). Garvin, writing in 1993, credited Senge with popularizing learning organizations (garvin-1993). Supel's 1993 review for a Federal Reserve Bank magazine shows the book reaching a general business readership (supel-1993).

## Development over time

1990: The Fifth Discipline, Doubleday Currency (mit-sloan-senge; supel-1993). 1992: Senge's paper on systems thinking as inseparable from learning organizations, tied to the new MIT Center for Organizational Learning (senge-1992). 1993: Garvin proposes a more operational alternative (garvin-1993). 2006: second edition (wikipedia-fifth-discipline). Senge later became founding chair of the Society for Organizational Learning (mit-sloan-senge). 1998 onward: systems scholars review and critique the model (flood-1998; caldwell-2012). Not found: an opened account of the Fieldbook (1994) or of changes in the 2006 edition.

## Scope and boundaries

The model applies to organizations and to the people and teams in them. Smith's quoted definitions place personal mastery at the individual level, team learning at the group level, and shared vision and systems thinking at the organizational level (smith-2001). It is a model of capacities to build, not a diagnostic instrument; no opened source describes a standard measure. Smith notes that very few organizations come close to the combination of characteristics described (smith-2001), so the model describes an aspiration more than an observed type.

## Neighboring concepts

- **Learning organization (concept):** the five disciplines are Senge's route to the learning organization (flood-1998; garvin-1993). Garvin's alternative defines the learning organization as skilled at creating, acquiring, and transferring knowledge (garvin-1993).
- **Organizational learning:** Senge's 1992 abstract calls organizational learning intrinsically systemic (senge-1992).
- **Systems thinking (concept):** one of the five disciplines and the integrating one (flood-1998; smith-2001).
- **Dialogue:** the starting point of team learning (smith-2001).

## Theoretical fit

The model belongs to systems thinking: Flood and Smith both treat systems thinking as the discipline that integrates the others (flood-1998; smith-2001), and Senge's 1992 abstract grounds organizational learning in system dynamics (senge-1992). Its assumption is that learning is a property of the whole system, not only of individuals (senge-1992). Caldwell argues the model is a systems or structural model and therefore cannot theorize the organizing practices of learning (caldwell-2012). Smith observes that the theory is not set in a political or moral framework (smith-2001).

## Mechanism, measurement, and practice

Smith describes each discipline, in his own words, as a set of principles and practices that people study and master, at three levels (smith-2001). Personal mastery means continually clarifying and deepening personal vision; mental models are deeply ingrained assumptions that shape understanding; building shared vision seeks commitment rather than compliance; team learning aligns and develops a team's capacities and starts with dialogue (smith-2001; supel-1993). Systems thinking means seeing interrelationships rather than linear cause-effect chains (supel-1993). Not found: a validated, widely used measure of the five disciplines. OpenAlex searches returned theses and small studies only.

## Evidence

Supel, reviewing the book in 1993, noted the absence of data for a representative set of non-learning firms (supel-1993). Smith writes there is little concrete evidence on the approach's results (smith-2001). Garvin found the recommendations too abstract to act on (garvin-1993). No meta-analysis or large comparative study was found. The evidence base is therefore case-based and thin.

## Downstream consequences

Garvin credits Senge with popularizing learning organizations (garvin-1993). The MIT Center for Organizational Learning (senge-1992) and the Society for Organizational Learning, of which Senge was founding chair (mit-sloan-senge), carried the work into organizations. The model drew sustained responses from systems scholars (flood-1998; caldwell-2012) and a more operational counter-model from Garvin (garvin-1993).

## Debates and critiques

- **Too abstract to act on:** Garvin wrote that discussions of learning organizations had often been reverential and utopian, and that their recommendations were far too abstract (garvin-1993).
- **Thin evidence:** Supel noted the lack of data on non-learning firms (supel-1993); Smith says there is little concrete evidence (smith-2001).
- **Practice and agency:** Caldwell says Senge did not define the social practices that would realize the learning organization's ideals; the model cannot theorize the organizing practices of learning and change, and it does little to disperse agency, power, knowledge, and autonomy at work. He concludes the concept now faces final abandonment as a guide to change (caldwell-2012).
- **Politics:** Smith says the theory is not fully set in a political or moral framework, and few organizations match its description (smith-2001).
- **On the other side:** Supel judged the odds of the book enduring as a paradigm quite high (supel-1993).

## Open questions

- Direct intellectual sources of the model (Forrester, Argyris, Bohm). No opened source names them as sources.
- Contents of The Fifth Discipline Fieldbook (1994) and changes in the 2006 edition.
- Content of Flood's critique (only the abstract was read).
- Empirical studies that measure the five disciplines with a validated instrument.
- Hansen and colleagues' (2020) argument on responsible innovation; only a paraphrase was available.

## Proposed links and relations

- originators: person:peter-senge (garvin-1993; mit-sloan-senge) — planned page.
- related: concept:learning-organization (flood-1998), concept:systems-thinking (flood-1998), concept:organizational-learning (senge-1992), concept:double-loop-learning — no opened source links it; not proposed.
- family: learning.

## Components and dimensions

1. **Personal mastery:** the discipline of continually clarifying and deepening personal vision (smith-2001); Supel describes using the gap between vision and reality as creative tension (supel-1993, paraphrase only, not used).
2. **Mental models:** deeply ingrained assumptions, generalizations, or images that influence how people understand the world (smith-2001).
3. **Building shared vision:** a shared picture of the future that fosters commitment rather than compliance (smith-2001; supel-1993).
4. **Team learning:** aligning and developing a team's capacities to create the results its members desire; it starts with dialogue (smith-2001).
5. **Systems thinking:** the fifth discipline, which integrates the others into a coherent body of theory and practice (smith-2001; flood-1998), and which means seeing interrelationships rather than linear cause-effect chains (supel-1993).
