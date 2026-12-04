---
id: concept:learning-organization
kind: concept
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-03
working_definition: "A learning organization is an organization that, as a whole, continually creates, acquires, and transfers knowledge and changes its own behavior and practices to reflect that knowledge; the term names a prescriptive ideal that organizations approach, not the general process by which any organization learns."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
searches:
  - { where: web search, query: "Garvin 1993 \"Building a Learning Organization\" hbr.org \"a learning organization is an organization skilled at\"", note: "Found a full-text copy on archive.org and the AHRQ PSNet citation record (volume 71, issue 4, pages 78-91)." }
  - { where: web search, query: "Senge \"The Fifth Discipline\" 1990 \"learning organizations\" \"where people continually expand their capacity\" pdf chapter 1", note: "Found the publisher excerpt of chapter 1 on Barnes & Noble (ISBN 0385517254; the page shows publisher Random House but no date or edition) and the infed article on Senge." }
  - { where: Open Library, query: "isbn 0385517254", note: "Catalog record: The Fifth Discipline, Currency, March 21, 2006. Confirms year and publisher only; no edition statement, so the edition label was dropped." }
  - { where: OpenAlex, query: "doi:10.1177/001872679705000104 (Tsang 1997)", note: "Abstract read." }
  - { where: OpenAlex, query: "doi:10.1108/09696470810907374 (Grieves 2008)", note: "Abstract read; critical source." }
  - { where: web search, query: "Pedler Burgoyne Boydell learning company \"facilitates the learning of all its members and continuously transforms itself\"", note: "Found the infed overview of the learning organization, which quotes Pedler et al. (1991), Watkins and Marsick, Finger and Brand, and Easterby-Smith and Araujo. The Learning Company book itself was not opened." }
  - { where: OpenAlex, query: "construct of the learning organization dimensions measurement validation", note: "Found Yang, Watkins and Marsick (2004), HRDQ 15(1); abstract read." }
  - { where: OpenAlex, query: "Tsang learning organization dichotomy descriptive prescriptive", note: "Search did not return the article; reached it by DOI instead." }
  - { where: web search, query: "Argyris Schon 1978 organizational learning (via the Schön research file)", note: "No open text of the 1978 book found; lineage is taken from infed." }
sources_read:
  - { id: senge-2006, tier: primary, read: excerpt, note: "Senge, The Fifth Discipline (Currency, 2006 printing per the Open Library catalog record for ISBN 0385517254; the Barnes & Noble page names Random House and shows no date or edition; first published 1990 per infed-lo). Publisher excerpt of chapter 1 on Barnes & Noble. The book that popularized the term; written for managers, advocacy rather than research." }
  - { id: garvin-1993, tier: primary, read: full-text, note: "Garvin, Building a Learning Organization, Harvard Business Review 71(4), 1993. Full text read in an OCR scan on archive.org. Influential practitioner article by a Harvard Business School professor; proposes its own definition and criticizes earlier ones as utopian." }
  - { id: yang-2004, tier: primary, read: abstract, note: "Yang, Watkins and Marsick, The construct of the learning organization, Human Resource Development Quarterly 15(1), 2004. Peer-reviewed validation study of a measure; the authors developed the measure, so it is self-evaluation." }
  - { id: tsang-1997, tier: secondary, read: abstract, critical: true, note: "Tsang, Organizational learning and the learning organization, Human Relations 50(1), 1997. Peer-reviewed review that separates the two literatures and criticizes the prescriptive one for weak method." }
  - { id: grieves-2008, tier: secondary, read: abstract, critical: true, note: "Grieves, Why we should abandon the idea of the learning organization, The Learning Organization 15(6), 2008. Peer-reviewed polemic; argues for abandoning the concept." }
  - { id: infed-lo, tier: secondary, read: full-text, note: "Mark K. Smith, The learning organization, infed.org (2001, revised 2007, updated 2024). Educational encyclopedia overview; quotes Pedler et al., Watkins and Marsick, Finger and Brand, Easterby-Smith and Araujo, and Kerka. Secondhand for those authors." }
  - { id: infed-senge, tier: secondary, read: full-text, note: "Mark K. Smith, Peter Senge and the learning organization, infed.org (2001). Sympathetic but critical overview of Senge." }
claims:
  - { claim: "Senge describes learning organizations as places where people continually expand their capacity to create the results they truly desire.", source: senge-2006, location: "chapter 1 excerpt", excerpt: "organizations where people continually expand their capacity to create the results they truly desire", read: excerpt }
  - { claim: "Senge's description continues with organizations where new patterns of thinking are nurtured and collective aspiration is set free.", source: senge-2006, location: "chapter 1 excerpt", excerpt: "where new and expansive patterns of thinking are nurtured, where collective aspiration is set free", read: excerpt }
  - { claim: "Senge held that five component technologies were converging to make learning organizations possible.", source: senge-2006, location: "chapter 1 excerpt", excerpt: "five new component technologies are gradually converging to innovate learning organizations", read: excerpt }
  - { claim: "Senge presents systems thinking as a conceptual framework and body of knowledge and tools.", source: senge-2006, location: "chapter 1 excerpt", excerpt: "a conceptual framework, a body of knowledge and tools", read: excerpt }
  - { claim: "Senge cites Arie de Geus of Shell, who treated planning as learning and corporate planning as institutional learning.", source: senge-2006, location: "chapter 1 excerpt", excerpt: "we think of planning as learning and of corporate planning as institutional learning", read: excerpt }
  - { claim: "The Fifth Discipline was published in 1990 and brought Senge to wide attention.", source: infed-senge, location: "introduction", excerpt: "Peter Senge's 1990 book The Fifth Discipline that brought him firmly into the limelight", read: full-text }
  - { claim: "Smith calls systems thinking the conceptual cornerstone of Senge's approach, the fifth discipline.", source: infed-senge, location: "section on the five disciplines", excerpt: "Systemic thinking is the conceptual cornerstone ('The Fifth Discipline') of his approach.", read: full-text }
  - { claim: "Senge was influenced by Chris Argyris, Schön's collaborator.", source: infed-senge, location: "section on mental models", excerpt: "Peter Senge is also influenced here by Schön's collaborator on a number of projects, Chris Argyris.", read: full-text }
  - { claim: "Smith finds very few organizations that come close to Senge's combination of characteristics.", source: infed-senge, location: "critique section", excerpt: "We can find very few organizations that come close to the combination of characteristics", read: full-text }
  - { claim: "Smith argues Senge's theory is not fully set in a political or moral framework.", source: infed-senge, location: "critique section", excerpt: "his theory is not fully set in a political or moral framework", read: full-text }
  - { claim: "Smith notes the approach requires significant effort from the practitioner.", source: infed-senge, location: "critique section", excerpt: "the approach entails significant effort on the part of the practitioner", read: full-text }
  - { claim: "Garvin defines a learning organization as one skilled at creating, acquiring, and transferring knowledge.", source: garvin-1993, location: "definition section", excerpt: "an organization skilled at creating, acquiring and transferring knowledge", read: full-text }
  - { claim: "Garvin's definition adds that it modifies its behavior to reflect new knowledge and insights.", source: garvin-1993, location: "definition section", excerpt: "and at modifying its behavior to reflect new knowledge and insights", read: full-text }
  - { claim: "Garvin argues that without changes in how work gets done, only the potential for improvement exists.", source: garvin-1993, location: "definition section", excerpt: "Without accompanying changes in the way that work gets done, only the potential for improvement exists.", read: full-text }
  - { claim: "Garvin found earlier scholarly discussions reverential and utopian.", source: garvin-1993, location: "opening section", excerpt: "have often been reverential and utopian", read: full-text }
  - { claim: "Garvin says learning organizations are skilled at five main activities.", source: garvin-1993, location: "building blocks section", excerpt: "Learning organizations are skilled at five main activities", read: full-text }
  - { claim: "Garvin lists the five activities as systematic problem solving, experimentation, learning from past experience, learning from others, and transferring knowledge.", source: garvin-1993, location: "building blocks section", excerpt: "Learning organizations are skilled at five main activities: systematic problem solving, experimentation with new approaches,", read: full-text }
  - { claim: "Garvin called for a plausible, well-grounded definition of learning organizations.", source: garvin-1993, location: "opening section", excerpt: "a plausible, well-grounded definition", read: full-text }
  - { claim: "Smith lists Senge's five disciplines as systems thinking, personal mastery, mental models, building shared vision, and team learning.", source: infed-senge, location: "section on the five disciplines", excerpt: "Systems thinking / Personal mastery / Mental models / Building shared vision / Team learning", read: full-text }
  - { claim: "Garvin proposed the half-life curve as a measure of learning.", source: garvin-1993, location: "measurement section", excerpt: "A half-life curve measures the time it takes to achieve a 50% improvement in a specified performance measure.", read: full-text }
  - { claim: "Garvin writes that no learning organization is built overnight.", source: garvin-1993, location: "closing section", excerpt: "No learning organization is built overnight.", read: full-text }
  - { claim: "Garvin describes learning as proceeding in stages, starting with a cognitive step and then a behavioral one.", source: garvin-1993, location: "measurement section", excerpt: "The first step is cognitive", read: full-text }
  - { claim: "Pedler, Burgoyne and Boydell (1991) define a learning company as one that facilitates the learning of all its members and continuously transforms itself.", source: infed-lo, location: "definitions section", excerpt: "A Learning Company is an organization that facilitates the learning of all its members and continuously transforms itself.", read: full-text }
  - { claim: "Watkins and Marsick characterize learning organizations by total employee involvement in collaborative, collectively accountable change.", source: infed-lo, location: "definitions section", excerpt: "characterized by total employee involvement in a process of collaboratively conducted, collectively accountable change", read: full-text }
  - { claim: "Finger and Brand treat organizational learning as the process by which organizations reach the ideal of a learning organization.", source: infed-lo, location: "section on organizational learning", excerpt: "activity and the process by which organizations eventually reach th[e] ideal of a learning organization", read: full-text }
  - { claim: "Easterby-Smith and Araujo describe the learning organization literature as action-oriented and geared to diagnostic and evaluative tools.", source: infed-lo, location: "section on organizational learning", excerpt: "has an action orientation, and is geared toward using specific diagnostic and evaluative methodological tools", read: full-text }
  - { claim: "Schön described the building of learning systems as a groping and inductive process without an adequate theoretical basis.", source: infed-lo, location: "section on Schön", excerpt: "a groping and inductive process for which there is no adequate theoretical basis", read: full-text }
  - { claim: "Smith judges The Fifth Discipline probably the most significant factor in popularizing the idea of the learning organization.", source: infed-lo, location: "section on Senge", excerpt: "it is probably this book that has been the most significant factor in popularising the notion of the learning organization", read: full-text }
  - { claim: "Over 750,000 copies of The Fifth Discipline were sold in the decade after publication.", source: infed-lo, location: "section on Senge", excerpt: "Over 750,000 copies of The Fifth Discipline (1990) were sold in the decade following its publication", read: full-text }
  - { claim: "Smith, citing Kerka, says it is difficult to find real-life examples of learning organizations.", source: infed-lo, location: "problems section", excerpt: "It is certainly difficult to find real-life examples of learning organizations (Kerka 1995).", read: full-text }
  - { claim: "Smith judges the model theoretically underpowered.", source: infed-lo, location: "problems section", excerpt: "it is theoretically underpowered", read: full-text }
  - { claim: "Tsang identifies a dichotomy between two main streams of theorizing in the field.", source: tsang-1997, location: "abstract", excerpt: "This article examines the dichotomy between the two main streams of theorizing in the field.", read: abstract }
  - { claim: "The prescriptive stream on the learning organization asks how an organization should learn.", source: tsang-1997, location: "abstract", excerpt: "How should an organization learn?", read: abstract }
  - { claim: "The descriptive stream on organizational learning asks how an organization does learn.", source: tsang-1997, location: "abstract", excerpt: "tackles the question \"How does an organization learn?\"", read: abstract }
  - { claim: "Tsang says prescriptive works are based on the authors' consulting experience and seldom follow rigorous methods.", source: tsang-1997, location: "abstract", excerpt: "based on the authors' consulting experience", read: abstract }
  - { claim: "Tsang says prescriptive writers tend to overgeneralize their theories to all organizations.", source: tsang-1997, location: "abstract", excerpt: "They also tend to overgeneralize their theories to all types of organization.", read: abstract }
  - { claim: "Grieves proposes that the idea of the learning organization be abandoned.", source: grieves-2008, location: "abstract", excerpt: "The purpose of this paper is to propose that the idea of the learning organization should be abandoned", read: abstract }
  - { claim: "Grieves argues the concept has caused confusion because of its theoretical and methodological premises.", source: grieves-2008, location: "abstract", excerpt: "The concept has resulted in confusion because of the theoretical and methodological premises on which it is based.", read: abstract }
  - { claim: "Grieves proposes that research turn to more pragmatic issues of organizational learning.", source: grieves-2008, location: "abstract", excerpt: "the concept should be abandoned and research should be focused instead on more pragmatic issues", read: abstract }
  - { claim: "Yang, Watkins and Marsick developed and validated a multidimensional measure of the learning organization.", source: yang-2004, location: "abstract", excerpt: "This research describes efforts to develop and validate a multidimensional measure of the learning organization.", read: abstract }
  - { claim: "They obtained acceptable reliability for seven proposed dimensions.", source: yang-2004, location: "abstract", excerpt: "Acceptable reliability estimates were obtained for the seven proposed dimensions.", read: abstract }
  - { claim: "Their validity evidence included links to organizational performance outcomes.", source: yang-2004, location: "abstract", excerpt: "nomological network among dimensions of the learning organization, and organizational performance outcomes.", read: abstract }
---

## Scope plan

Concept in management and organization development: an organization that continually builds, shares, and acts on knowledge in order to change. Closely tied to organizational learning research. Aliases: learning company, organizational learning (related), "the fifth discipline," learning-oriented organization.

Leads (unverified; I saw titles in search results but opened none): Senge, The Fifth Discipline (Doubleday, 1990); Argyris and Schon, Organizational Learning (1978); Garvin, "Building a learning organization," Harvard Business Review, 1993; Pedler, Burgoyne and Boydell, The Learning Company (1991); Revans on action learning; Cyert and March, A Behavioral Theory of the Firm (1963); Senge's earlier MIT work and the Forrester systems dynamics link.

Reviews and critiques: Easterby-Smith and Lyles, Handbook of Organizational Learning and Knowledge Management; Tsang 1997 on the organizational learning versus learning organization split; Garvin, Edmondson and Gino 2008; Coopey and others on power and ideology; Grieves on weak empirical grounding.

Neighbors to separate: organizational learning, knowledge management, action learning, double-loop learning, systems thinking, dynamic capabilities.

Roots to check: systems dynamics (Forrester), Argyris and Schon's theory of action, behavioral theory of the firm.

Queries: "learning organization" Senge 1990; Garvin "building a learning organization"; Tsang "organizational learning" "learning organization" distinction; Argyris Schon 1978; "learning company" Pedler. Use OpenAlex, Crossref, HBR and Sloan Review pages, infed.org as an index only.

## Definitions compared

Senge (senge-2006, chapter 1): learning organizations are organizations where people continually expand their capacity to create the results they truly desire, where new patterns of thinking are nurtured and collective aspiration is set free. Kind of thing: a type of organization, described as an aspiration. Entity: the organization, through its people. Essential features: expanding capacity, new thinking, collective aspiration, learning together. Dimensions: the five disciplines (systems thinking, personal mastery, mental models, shared vision, team learning; the excerpt reached four; infed-senge lists all five). Stability: a continuing process, never finished.

Pedler, Burgoyne and Boydell, 1991, as quoted in infed-lo: a learning company is an organization that facilitates the learning of all its members and continuously transforms itself. Kind: a type of organization. Entity: organization and all members. Essential features: facilitating everyone's learning; continuous self-transformation. Stability: continuous change.

Garvin (garvin-1993): an organization skilled at creating, acquiring, and transferring knowledge, and at modifying its behavior to reflect new knowledge and insights. Kind: a type of organization defined by skills. Entity: the organization. Essential features: knowledge creation, acquisition, transfer, and behavior change. Dimensions: five activities (systematic problem solving, experimentation, learning from past experience, learning from others, knowledge transfer). Stability: built over time; "no learning organization is built overnight." Garvin rejected earlier definitions as reverential and utopian and insisted on behavior change, not ideas alone.

Watkins and Marsick, as quoted in infed-lo: characterized by total employee involvement in collaboratively conducted, collectively accountable change. Kind: an organizational condition. Entity: organization, all employees. Yang, Watkins and Marsick (yang-2004) turned this into seven measured dimensions.

Finger and Brand, as quoted in infed-lo: organizational learning is the activity and process by which organizations reach the ideal of a learning organization. This treats the learning organization as an ideal end state and organizational learning as the process toward it.

Tsang (tsang-1997): the learning organization literature is prescriptive ("How should an organization learn?"); the organizational learning literature is descriptive ("How does an organization learn?").

Comparison: All definitions place the concept at the level of the whole organization. Senge and Pedler stress people's capacity and continuous transformation; Garvin stresses knowledge processes plus behavior change. All treat it as an ideal or a type that organizations approach, not a fixed state.

Working definition: "A learning organization is an organization that, as a whole, continually creates, acquires, and transfers knowledge and changes its own behavior and practices to reflect that knowledge; the term names a prescriptive ideal that organizations approach, not the general process by which any organization learns."

Tests. Not circular: the definiens does not use "learning organization"; "learns" appears only in the contrast clause naming the neighbor. Not defined by causes or effects: it names the activities and behavior change that make up the thing (Garvin treats behavior change as part of the definition), not its outcomes such as performance. Says what it is: yes, a kind of organization with stated features. Not too broad: it excludes ordinary organizational learning, which every organization does (Tsang), by requiring continual, organization-wide practice and by naming the prescriptive ideal. Not too narrow: it covers Senge's capacity-centered version, Pedler's self-transforming company, Garvin's knowledge-skill version, and Watkins and Marsick's employee-involvement version.

## Word history

Not found: no source opened names who first used the exact phrase "learning organization" or when. What the sources show: Schön's Beyond the Stable State (1971; 1973 edition cited) spoke of "learning systems" and described building them as a groping and inductive process without an adequate theoretical basis (infed-lo). Pedler, Burgoyne and Boydell used "learning company" in 1991 (infed-lo). Senge's The Fifth Discipline (1990) brought Senge into the limelight (infed-senge), and Smith calls it probably the most significant factor in popularizing the notion (infed-lo; over 750,000 copies sold in the following decade). Senge quotes Arie de Geus of Shell, who spoke of corporate planning as "institutional learning" (senge-2006). The term was not borrowed from another field in any source read.

## Intellectual lineage

Schön's learning systems (infed-lo). Argyris and Schön's work on feedback and single- and double-loop learning, as presented in infed-lo. Senge was influenced by Chris Argyris (infed-senge). Senge's systems thinking is described as a conceptual framework and body of knowledge and tools (senge-2006) and is the cornerstone of his approach (infed-senge). Senge draws on Shell's planning-as-learning practice under Arie de Geus (senge-2006). The scope plan's links to Forrester's system dynamics, Cyert and March, and Revans were not confirmed in any opened source.

## Historical context

The idea took shape in management writing for practitioners. Senge wrote in 1990 from MIT (infed-senge). Garvin wrote in Harvard Business Review in 1993, complaining that earlier discussions were reverential and utopian and lacked a practical framework (garvin-1993). Smith places the idea alongside debates about the "learning society" and constant change, going back to Schön (infed-lo). Tsang notes that prescriptive works drew on consulting experience (tsang-1997).

## Development over time

1971: Schön, Beyond the Stable State, learning systems (infed-lo). 1990: Senge, The Fifth Discipline (infed-senge). 1991: Pedler, Burgoyne and Boydell, The Learning Company (infed-lo). 1993: Garvin's HBR article with a definition, five activities, and measurement proposals (garvin-1993). 1997: Tsang separates the prescriptive learning organization literature from descriptive organizational learning research (tsang-1997). 1999: Easterby-Smith and Araujo and Finger and Brand restate the split (infed-lo). 2004: Yang, Watkins and Marsick validate a seven-dimension measure (yang-2004). 2006: the printing of Senge's book whose excerpt was read (senge-2006). 2008: Grieves proposes abandoning the concept (grieves-2008).

## Scope and boundaries

Applies to whole organizations, through their members (all definitions above). It is prescriptive: it says how organizations should learn (tsang-1997). It does not apply to individual learning alone or to occasional learning events. Garvin excludes organizations that generate ideas without changing how work gets done (garvin-1993). Tsang warns that prescriptive writers overgeneralize their theories to all types of organization (tsang-1997), so the concept's applicability across organization types is contested.

## Neighboring concepts

Organizational learning: descriptive research on how organizations learn (tsang-1997); for Finger and Brand, the process by which organizations approach the learning-organization ideal (infed-lo). Easterby-Smith and Araujo distinguish the action orientation and diagnostic tools of the learning organization literature (infed-lo). Systems thinking: one of Senge's five disciplines, his cornerstone (infed-senge), not the whole concept. Double-loop learning: infed-lo credits Argyris and Schön's interest in feedback and single- and double-loop learning as important for later developments; it does not assign the idea to either literature. Knowledge management and action learning were not discussed in sources read.

## Theoretical fit

Senge's version rests on systems thinking (senge-2006; infed-senge). Grieves's abstract names systems theory among the premises he examines and finds wanting (grieves-2008). Garvin's version rests on knowledge processes and behavior change (garvin-1993). Assumptions: organizations can be designed to learn continuously; the interests of members and organization can align. Smith questions the latter, saying the theory is not set in a political or moral framework (infed-senge).

## Mechanism, measurement, and practice

Mechanism, Senge: five disciplines converging (senge-2006). Garvin: five activities (systematic problem solving, experimentation, learning from past experience, learning from others, knowledge transfer) (garvin-1993); learning proceeds from a cognitive step to a behavioral step to performance improvement (garvin-1993). Measurement: Garvin proposed the half-life curve, the time to reach a 50 percent improvement in a performance measure (garvin-1993). Yang, Watkins and Marsick developed and validated a multidimensional measure with acceptable reliability for seven dimensions (yang-2004). Practice: Smith says the approach requires significant effort from practitioners (infed-senge).

## Evidence

Evidence is limited and mostly case-based or self-reported. Tsang says prescriptive works rest on consulting experience and seldom follow rigorous methods (tsang-1997). Smith, citing Kerka, says real-life examples are hard to find (infed-lo), and finds very few organizations close to Senge's description (infed-senge). Yang and colleagues provide psychometric evidence for a measure; the abstract lists organizational performance outcomes among their validity evidence but gives no effect sizes (yang-2004). No meta-analysis was opened.

## Downstream consequences

Senge's book sold over 750,000 copies in its first decade (infed-lo). Senge became founding chair of the Society for Organizational Learning (infed-senge; noted in that page's summary but no verbatim excerpt recorded, so not used in the entry). A measurement tradition followed (yang-2004). A peer-reviewed journal titled The Learning Organization exists; Grieves's critique appeared there (grieves-2008, citation details).

## Debates and critiques

Rigor: Tsang criticizes the prescriptive literature for weak method and overgeneralization (tsang-1997). Abandonment: Grieves argues the concept has caused confusion through its theoretical and methodological premises and should be abandoned in favor of more pragmatic organizational learning research (grieves-2008). Rarity and theory: Smith calls the model theoretically underpowered and notes how hard it is to find real examples (infed-lo). Politics: Smith says Senge's theory lacks a political or moral framework (infed-senge). Garvin's own critique of earlier writing as reverential and utopian (garvin-1993). These sources disagree with Senge on feasibility but not on the definition's core.

## Open questions

- Who first used the phrase "learning organization," and when.
- The direct link between Forrester's system dynamics and Senge's systems thinking (not in sources read).
- Whether any meta-analysis links learning-organization scores to performance.
- The original Pedler, Burgoyne and Boydell text (only quoted through infed).

## Proposed links and relations

- related: concept:organizational-learning (tsang-1997), concept:double-loop-learning (infed-lo), concept:systems-thinking (infed-senge), model:five-disciplines (infed-senge), work:the-fifth-discipline (infed-senge), person:peter-senge (senge-2006), person:donald-schon (infed-lo), person:chris-argyris (infed-senge).
- originators: none set; no source names a coiner. Senge is the popularizer, not shown to be the originator.
