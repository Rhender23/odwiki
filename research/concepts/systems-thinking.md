---
id: concept:systems-thinking
kind: concept
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-11
working_definition: "Systems thinking is a family of approaches to reasoning about and acting on real-world problems that treat a situation, or the inquiry into it, as an interconnected set of elements organized as a whole, attending to the interconnections and feedback among the elements rather than to the elements in isolation."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
searches:
  - { where: web search, query: "Arnold Wade 2015 \"A definition of systems thinking: a systems approach\" Procedia Computer Science", note: "Read the abstract as reproduced on stream.syscoi.com; ScienceDirect full text refused (robots)." }
  - { where: web search, query: "Richmond 1994 \"Systems thinking/system dynamics: Let's just get on with it\" System Dynamics Review abstract definition", note: "No openable text or abstract of Richmond found (Zendy page empty; Albany archive behind a bot check). Found Sterman (2002), read in full." }
  - { where: web search, query: "Monat Gannon 2015 \"What is Systems Thinking? A Review of Selected Literature Plus Recommendations\" American Journal of Systems Science", note: "Monat and Gannon (2015) not opened; found and read Amissah, Gannon, and Monat (2020), first 100,000 of 172,000 characters." }
  - { where: web search, query: "Checkland 2000 \"Soft systems methodology: a thirty year retrospective\" Systems Research and Behavioral Science pdf", note: "Read Checkland's summary of his plenary address in the 1999 System Dynamics Society proceedings." }
  - { where: web search, query: "Flood 1998 \"Fifth Discipline\": Review and Discussion Systemic Practice and Action Research abstract", note: "Read the abstract of Flood (1998)." }
  - { where: web search, query: "Jackson \"The origins and nature of critical systems thinking\" Systems Practice 1991 abstract", note: "Read the Springer abstract page of Jackson (1991); it summarizes the paper's structure only; not used." }
  - { where: web search, query: "Cabrera Colosi Lobdell 2008 \"Systems thinking\" Evaluation and Program Planning abstract", note: "Read the abstract of Cabrera, Colosi, and Lobdell (2008) on IDEAS/RePEc." }
  - { where: web search, query: "Senge 1990 \"The Leader's New Work: Building Learning Organizations\" Sloan Management Review \"systems thinking\"", note: "MIT SMR page showed no text on systems thinking; a third-party study summary was found but not used. The infed.org article on Senge was blocked for permission and not read." }
sources_read:
  - { id: checkland-1999, tier: primary, read: full-text, note: "Peter Checkland, Soft Systems Methodology: a 30-year retrospective, summary of a plenary address, System Dynamics Society 1999 conference proceedings. A short first-hand account by the originator of soft systems methodology; partisan for the soft approach." }
  - { id: sterman-2002, tier: secondary, read: full-text, note: "John D. Sterman, All models are wrong: reflections on becoming a systems scientist, System Dynamics Review 18(4), 2002. A prize lecture by a leading system dynamicist; argues for formal modeling; partisan for system dynamics." }
  - { id: cabrera-2008, tier: secondary, read: abstract, critical: true, note: "Derek Cabrera, Laura Colosi, and Claire Lobdell, Systems thinking, Evaluation and Program Planning 31(3), 2008. Peer-reviewed; criticizes the ambiguity of the term and proposes the authors' own four-rule model, so it is partisan for that model." }
  - { id: amissah-2020, tier: secondary, read: excerpt, critical: true, note: "Matthew Amissah, Thomas Gannon, and Jamie Monat, What is Systems Thinking? Expert Perspectives from the WPI Systems Thinking Colloquium of 2 October 2019, Systems 8(1), 2020. An open-access conference report that sets several experts' views side by side; shows disagreement. Read the first 100,000 of 172,000 characters." }
  - { id: arnold-wade-2015, tier: secondary, read: abstract, note: "Ross D. Arnold and Jon P. Wade, A definition of systems thinking: a systems approach, Procedia Computer Science 44, 2015. Conference paper; read the abstract only." }
  - { id: flood-1998, tier: secondary, read: abstract, note: "R. L. Flood, Fifth Discipline: Review and Discussion, Systemic Practice and Action Research 11, 1998. A review of Senge by a critical systems scholar; read the abstract only." }
claims:
  - { claim: "Arnold and Wade write that many different definitions of systems thinking can be found throughout the systems community.", source: arnold-wade-2015, location: "abstract", excerpt: "Many different definitions of systems thinking can be found throughout the systems community", read: abstract }
  - { claim: "Arnold and Wade tested their proposed definition against a System Test and three widely accepted system archetypes.", source: arnold-wade-2015, location: "abstract", excerpt: "The definition was tested for fidelity against a System Test and against three widely accepted system archetypes.", read: abstract }
  - { claim: "Evaluation is one of many fields where systems thinking is popular and is said to hold great promise.", source: cabrera-2008, location: "abstract", excerpt: "Evaluation is one of many fields where systems thinking is popular and is said to hold great promise.", read: abstract }
  - { claim: "Cabrera, Colosi, and Lobdell write that there is disagreement about what constitutes systems thinking.", source: cabrera-2008, location: "abstract", excerpt: "However, there is disagreement about what constitutes systems thinking.", read: abstract }
  - { claim: "They write that its meaning is ambiguous and that systems scholars have made diverse and divergent attempts to describe it.", source: cabrera-2008, location: "abstract", excerpt: "Its meaning is ambiguous, and systems scholars have made diverse and divergent attempts to describe it.", read: abstract }
  - { claim: "Alternative origins proposed for systems thinking include von Bertalanffy, Aristotle, Lao Tsu, or multiple waves.", source: cabrera-2008, location: "abstract", excerpt: "Alternative origins include: von Bertalanffy, Aristotle, Lao Tsu or multiple aperiodic waves.", read: abstract }
  - { claim: "Some scholars treat systems thinking as synonymous with the systems sciences, such as nonlinear dynamics, complexity, and chaos.", source: cabrera-2008, location: "abstract", excerpt: "Some scholars describe it as synonymous with systems sciences (i.e., nonlinear dynamics, complexity, chaos).", read: abstract }
  - { claim: "Others view it as a taxonomy, a laundry list of systems approaches.", source: cabrera-2008, location: "abstract", excerpt: "Others view it as taxonomy--a laundry list of systems approaches.", read: abstract }
  - { claim: "Cabrera and colleagues describe systems thinking as an emergent property of four simple conceptual patterns or rules.", source: cabrera-2008, location: "abstract", excerpt: "Recent work in systems thinking describes it as an emergent property of four simple conceptual patterns (rules).", read: abstract }
  - { claim: "The WPI colloquium report says there are several distinct flavors of systems thinking, in practice and in scholarship.", source: amissah-2020, location: "abstract", excerpt: "There are currently several distinct flavors of systems thinking, both in practice and scholarship.", read: excerpt }
  - { claim: "The report describes systems thinking as an approach to reasoning about and treating real-world problems.", source: amissah-2020, location: "abstract", excerpt: "Systems thinking is an approach to reasoning and treatment of real-world problems", read: excerpt }
  - { claim: "Kasser said the definition of systems thinking depends on who you ask or what you read.", source: amissah-2020, location: "Kasser section", excerpt: "the definition of systems thinking depends on who you ask or what you read.", read: excerpt }
  - { claim: "Kasser distinguished systemic thinking, about a system as a whole, from systematic thinking, a methodical step-by-step process.", source: amissah-2020, location: "Kasser section", excerpt: "systematic thinking is about employing a methodical step-by-step process.", read: excerpt }
  - { claim: "Stroh, citing Donella Meadows, defined a system as an interconnected set of elements coherently organized to achieve something.", source: amissah-2020, location: "Stroh section", excerpt: "a system as an interconnected set of elements that is coherently organized in a way that achieves something.", read: excerpt }
  - { claim: "Stroh described systems thinking as the ability to understand these interconnections so as to achieve a desired purpose.", source: amissah-2020, location: "Stroh section", excerpt: "systems thinking is the ability to understand these interconnections in such a way as to achieve a desired purpose.", read: excerpt }
  - { claim: "Stroh's change process builds on the creative tension model introduced by Peter Senge in The Fifth Discipline.", source: amissah-2020, location: "Stroh section", excerpt: "builds on the creative tension model introduced by our colleague Peter Senge in The Fifth Discipline.", read: excerpt }
  - { claim: "Cavana described soft modelling as conceptual and contextual approaches that tend to be more pluralistic and holistic than hard models.", source: amissah-2020, location: "Cavana section", excerpt: "Soft modelling refers to conceptual and contextual approaches that tend to be more realistic, pluralistic, and holistic", read: excerpt }
  - { claim: "Checkland wrote that hard systems thinkers choose to see the world as systemic.", source: checkland-1999, location: "section IV", excerpt: "hard systems thinkers choose to see the world as systemic.", read: full-text }
  - { claim: "Checkland wrote that soft systems thinkers choose to see the world as problematic.", source: checkland-1999, location: "section IV", excerpt: "choose to see the world as problematic", read: full-text }
  - { claim: "Soft systems thinkers believe the process of inquiry into the world can be organized as a learning system.", source: checkland-1999, location: "section IV", excerpt: "believe that the process of inquiry into the world can be organized as a learning system.", read: full-text }
  - { claim: "Checkland placed systems engineering, RAND systems analysis, and classical operational research among hard approaches.", source: checkland-1999, location: "section IV", excerpt: "(hence: SE, RANDSA, Classical OR etc)", read: full-text }
  - { claim: "Checkland contrasted his methodology with the hard systems engineering approach.", source: checkland-1999, location: "section II", excerpt: "hard systems engineering (SE) approach", read: full-text }
  - { claim: "Sterman wrote that systems thinking requires understanding that all models are wrong and humility about the limits of knowledge.", source: sterman-2002, location: "p. 501", excerpt: "requires understanding that all models are wrong and humility about the limitations of our knowledge.", read: full-text }
  - { claim: "Sterman wrote that understanding complex systems requires formal models and simulations to test mental models.", source: sterman-2002, location: "p. 501", excerpt: "requires the use of formal models and simulations to test our mental models.", read: full-text }
  - { claim: "Sterman wrote that simulation is essential for effective systems thinking, even when the purpose is insight.", source: sterman-2002, location: "p. 524", excerpt: "Simulation is essential for effective systems thinking, even when the purpose is insight", read: full-text }
  - { claim: "Sterman wrote that it is hard to underestimate the power of the feedback view.", source: sterman-2002, location: "p. 505", excerpt: "It is hard to underestimate the power of the feedback view.", read: full-text }
  - { claim: "Sterman wrote that system dynamics helps expand the boundaries of mental models.", source: sterman-2002, location: "p. 505", excerpt: "System dynamics helps us expand the boundaries of our mental models.", read: full-text }
  - { claim: "Senge named five disciplines: personal mastery, mental models, shared vision, team learning, and systems thinking.", source: flood-1998, location: "abstract", excerpt: "personal mastery, mental models, shared vision, team learning, and systems thinking", read: abstract }
  - { claim: "In Flood's abstract, systemic thinking is the discipline that integrates Senge's five disciplines.", source: flood-1998, location: "abstract", excerpt: "Systemic thinking is the discipline that integrates all five disciplines.", read: abstract }
  - { claim: "Flood's paper concludes with an outline critique of Senge's work.", source: flood-1998, location: "abstract", excerpt: "The paper concludes with an outline critique of Senge's work.", read: abstract }
---

## Scope plan

What it is: a way of analyzing problems by looking at interrelationships, feedback loops, and wholes instead of parts; field: management and OD, drawing on systems science. Definitions vary widely, so the researcher must compare them.

Aliases: systems approach, systems perspective, system dynamics thinking, soft systems thinking, "the fifth discipline."

Leads (unverified): Senge, "The Fifth Discipline" (1990); Forrester, "Industrial Dynamics" (1961); Checkland, "Systems Thinking, Systems Practice" (1981); Churchman, "The Systems Approach" (1968); Meadows, "Thinking in Systems" (2008, posthumous); Richmond's 1987 or 1994 papers using the term (check origin); Midgley on systems methodologies; Ackoff. Possible first use of "systems thinking" is unresolved; check Richmond and Checkland.

Critique: Midgley and Jackson on boundary critique and critical systems thinking; critiques that the term is a buzzword.

Neighbors: general systems theory, cybernetics, complexity science, design thinking, systems dynamics.

Roots: von Bertalanffy's biology, engineering feedback control, operations research; confirm.

Queries: "systems thinking" definition review; Richmond "systems thinking" 1987 System Dynamics Review; Checkland 1981; Senge 1990 fifth discipline; Midgley critical systems thinking; Meadows Thinking in Systems; "systems thinking" origin of term. Use OpenAlex, Crossref, Wiley and Springer publisher pages, encyclopedias.

## Definitions compared

1. Amissah, Gannon, and Monat (amissah-2020, abstract): an approach to reasoning about and treating real-world problems. Kind: an approach. Applies to: any problem. The report adds that there are several distinct flavors in practice and scholarship.
2. Stroh, in the same report (amissah-2020): the ability to understand interconnections among elements in such a way as to achieve a desired purpose, building on Meadows's definition of a system as an interconnected set of elements coherently organized to achieve something. Kind: an ability or skill. Applies to: individuals and groups working on problems.
3. Cabrera, Colosi, and Lobdell (cabrera-2008): an emergent property of four simple conceptual patterns or rules. They list rival views: a synonym for the systems sciences (nonlinear dynamics, complexity, chaos) or a taxonomy of systems approaches. Kind: a pattern of thinking. Applies to: individuals' reasoning.
4. Checkland (checkland-1999): two kinds. Hard systems thinkers choose to see the world as systemic; soft systems thinkers choose to see the world as problematic and organize the process of inquiry as a learning system. Kind: a stance toward the world or toward inquiry. Applies to: problem situations and the people inquiring into them.
5. Sterman (sterman-2002): systems thinking requires understanding that all models are wrong, and understanding complex systems requires formal models and simulations to test mental models; simulation is essential for effective systems thinking. Kind: a discipline tied to formal modeling. Applies to: decision makers and modelers.
6. Senge, as summarized by Flood (flood-1998): one of five disciplines, with personal mastery, mental models, shared vision, and team learning; Flood says it integrates the other four. Kind: a discipline of a learning organization. Applies to: people in organizations.
7. Arnold and Wade (arnold-wade-2015): note that many definitions circulate and none is established; they propose one (not read) and test it against a System Test and three system archetypes.

The sources agree on attention to interconnections among elements and to the whole. They differ on kind (approach, ability, stance, discipline, emergent pattern), on whether formal modeling is required (Sterman says yes; soft approaches favor conceptual models, amissah-2020), and on whether the system is in the world or in the inquiry (Checkland).

Working definition: Systems thinking is a family of approaches to reasoning about and acting on real-world problems that treat a situation, or the inquiry into it, as an interconnected set of elements organized as a whole, attending to the interconnections and feedback among the elements rather than to the elements in isolation.

Tests. Not circular: it replaces "system" with Meadows's description, an interconnected set of elements organized as a whole (amissah-2020), and does not use "thinking" to explain itself. Not defined by causes or effects: it says what the approaches do and attend to, not what produced them or what results they bring. Positive: the phrase "rather than in isolation" qualifies a positive statement. Not too broad: it excludes general systems theory, a proposed formal science rather than an approach to problems (see that entry), and Kasser's systematic thinking, a methodical step-by-step process (amissah-2020). Not too narrow: "family of approaches" covers hard and soft systems thinking (checkland-1999), system dynamics with formal simulation (sterman-2002), Senge's discipline (flood-1998), and Cabrera's rule-based view (cabrera-2008); "or the inquiry into it" covers Checkland's soft stance.

## Word history

Not found: no source opened in this session names who first used the phrase "systems thinking" or when. Searches for Richmond's papers in System Dynamics Review, a scope-plan lead for the term's origin, found no openable text or abstract. Cabrera, Colosi, and Lobdell note that alternative origins proposed for systems thinking include von Bertalanffy, Aristotle, Lao Tsu, or multiple waves (cabrera-2008). Kasser warns that the definition depends on who you ask or what you read (amissah-2020). Related terms in the sources: systemic thinking (flood-1998), hard and soft systems thinking (checkland-1999), soft modelling (amissah-2020). The term was not borrowed from a single field with a prior technical meaning, as far as the opened sources show.

## Intellectual lineage

General systems theory is one proposed origin (cabrera-2008). Engineering and operations research: Checkland places systems engineering, RAND systems analysis, and classical operational research in the hard tradition he set his soft methodology against (checkland-1999). System dynamics: Sterman ties effective systems thinking to simulation and calls the feedback view powerful (sterman-2002). Ancient sources such as Aristotle and Lao Tsu are named by some writers as origins (cabrera-2008). The scope plan's leads on Forrester, Churchman, and Ackoff were not opened.

## Historical context

Not found: the opened sources give no single date or institution for the emergence of systems thinking as a named approach. Checkland's summary is titled a 30-year retrospective of soft systems methodology; it gives no start date (checkland-1999). Sterman's 2002 prize lecture reflects on becoming a systems scientist in the system dynamics tradition (sterman-2002). By 2008, evaluation was one of many fields where systems thinking was popular (cabrera-2008).

## Development over time

Hard approaches: systems engineering, RAND systems analysis, classical operational research (checkland-1999). Soft systems thinking: Checkland's methodology, which treats inquiry as a learning system (checkland-1999). Senge's systems thinking as one of five disciplines (flood-1998); Flood reviewed it in 1998 (flood-1998). System dynamics view: simulation essential (sterman-2002). Cabrera and colleagues' four-rule view (cabrera-2008). Arnold and Wade's attempt at a single definition (arnold-wade-2015). A 2019 colloquium report sets several flavors side by side (amissah-2020).

## Scope and boundaries

Systems thinking applies to real-world problems in general (amissah-2020) and to fields from evaluation (cabrera-2008) to organizations (flood-1998). It differs from systematic thinking, a step-by-step process (amissah-2020). Its boundary with the systems sciences is contested: some treat it as synonymous with them (cabrera-2008). Whether it requires formal modeling is contested (sterman-2002; amissah-2020).

## Neighboring concepts

Systematic thinking: methodical step-by-step work, which Kasser distinguishes from systemic thinking about a whole (amissah-2020). System dynamics: a modeling method that Sterman says is needed for effective systems thinking (sterman-2002). Systems sciences, complexity, and chaos: some treat systems thinking as synonymous with these (cabrera-2008). General systems theory and cybernetics: see those entries; Cabrera and colleagues list von Bertalanffy as one proposed origin (cabrera-2008). Learning organization: Senge made systems thinking one of five disciplines (flood-1998).

## Theoretical fit

Systems thinking draws on the systems sciences (cabrera-2008). Hard versions assume the world is systemic; soft versions assume the world is problematic and that the inquiry can be organized as a learning system (checkland-1999). The system dynamics version assumes models are always wrong and must be tested by formal simulation (sterman-2002). Senge's version sits within a theory of the learning organization (flood-1998).

## Mechanism, measurement, and practice

Practice: hard systems engineering and analysis (checkland-1999); soft systems methodology, treating inquiry as a learning system (checkland-1999); simulation models that test mental models (sterman-2002); soft modelling with conceptual and contextual approaches (amissah-2020); Senge's disciplines in organizations (flood-1998); Cabrera's four rules applied to existing knowledge (cabrera-2008). Measurement: Arnold and Wade tested their definition against a System Test and three system archetypes (arnold-wade-2015); no opened source describes a validated measure of a person's systems thinking.

## Evidence

Not found: no meta-analysis or controlled study of the effects of systems thinking was found among the sources opened (Checkland 1999, Sterman 2002, Cabrera et al. 2008, Amissah et al. 2020, Arnold and Wade 2015, Flood 1998). Sterman argues from his experience as a modeler (sterman-2002). Arnold and Wade test a definition, not outcomes (arnold-wade-2015).

## Downstream consequences

Senge's use of systems thinking as the fifth discipline brought it into the learning organization literature (flood-1998). Stroh's change process builds on Senge's creative tension model (amissah-2020). In evaluation, systems thinking became popular and was said to hold great promise (cabrera-2008). Not found: an opened source on its uptake in Organization Development practice beyond Senge, or its spread into everyday language.

## Debates and critiques

Meaning: there is disagreement about what constitutes systems thinking, and its meaning is ambiguous (cabrera-2008); many definitions circulate and none is established (arnold-wade-2015); the definition depends on who you ask (amissah-2020). Origin: rival origins are proposed (cabrera-2008). Modeling: Sterman argues simulation is essential and those who think otherwise are mistaken (sterman-2002); Cavana's soft modelling uses conceptual and contextual approaches (amissah-2020). Hard versus soft: whether the world itself is systemic (checkland-1999). Senge: Flood offers an outline critique of Senge's work, whose content was not read (flood-1998). Critical systems thinking: Jackson's 1991 paper was found but only a structural summary of its abstract was read; not used.

## Open questions

- Who first used the phrase "systems thinking" and when.
- The content of Flood's critique of Senge (only the abstract was read).
- Senge's own definition of systems thinking (The Fifth Discipline not opened).
- Arnold and Wade's definition (abstract only).
- Evidence on outcomes of systems thinking in organizations.

## Proposed links and relations

- related: concept:general-systems-theory (cabrera-2008), concept:cybernetics, concept:open-systems, concept:learning-organization (flood-1998), work:the-fifth-discipline (flood-1998; amissah-2020), person:peter-senge (flood-1998), concept:feedback (sterman-2002).
- Body links: concept:general-systems-theory, concept:learning-organization, work:the-fifth-discipline, person:peter-senge, concept:feedback.
