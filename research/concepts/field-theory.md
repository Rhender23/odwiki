---
id: concept:field-theory
kind: concept
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-03
working_definition: "Field theory is Kurt Lewin's method and model for explaining the behavior of a person or group from the whole situation at a given moment: the person or group and their environment as it exists for them, treated as a set of coexisting, interdependent facts and forces."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
searches:
  - { where: web search, query: "Lewin field theory origin physics Gestalt \"field theory\" history psychology", note: "Found Britannica, Kihlstrom 2019, and other leads." }
  - { where: web search, query: "archive.org \"Field theory in social science\" Lewin Cartwright 1951 full text", note: "Found the archive.org text of Lewin 1951; read front matter and chapters 1 to 3." }
  - { where: web search, query: "Burnes Cooke 2013 \"Kurt Lewin's Field Theory: A Review and Re-evaluation\" International Journal of Management Reviews", note: "Found Lancaster and Stirling repository records; full text embargoed; abstract read via OpenAlex." }
  - { where: OpenAlex, query: "doi:10.1111/j.1468-2370.2012.00348.x", note: "Burnes and Cooke 2013 abstract." }
  - { where: web search, query: "Köhler \"Physische Gestalten\" 1920 field concept Faraday Maxwell Gestalt psychology Lewin field theory history", note: "Found Köhler 1959 (psychclassics), the NAS memoir of Köhler, and Westheimer 2023; the latter two do not discuss the field concept." }
  - { where: OpenAlex, query: "Psychologists' misuse of the auxiliary concepts of physics and mathematics", note: "London 1944, Psychological Review 51(5), DOI 10.1037/h0060199; closed access, no abstract; not read, not used." }
  - { where: web search, query: "\"Alvin Zander\" 1913 OR 1914 died group dynamics professor emeritus", note: "Surfaced Forsyth and Burnette 2005, which covers field theory applied to groups." }
sources_read:
  - { id: lewin-1951, tier: primary, read: excerpt, note: "Lewin, Field Theory in Social Science, edited by Cartwright (1951). Read the front matter and chapters 1 to 3 in the archive.org text (pp. 1 to about 65). The originating statement of the theory, in Lewin's own words." }
  - { id: kohler-1959, tier: primary, read: full-text, note: "Köhler's 1959 APA presidential address, Gestalt Psychology Today. Primary source for how a Gestalt founder related psychology to field physics. Partisan for Gestalt theory and against Hull's behaviorism." }
  - { id: britannica-field-theory, tier: tertiary, read: full-text, note: "Encyclopaedia Britannica article on field theory in psychology. Short, unsigned, undated reference entry. Used for the physics and topology borrowings." }
  - { id: kihlstrom-2019, tier: tertiary, read: full-text, note: "Kihlstrom, entry on Lewin in the Encyclopedia of Personality and Individual Differences (Springer, 2019). Signed scholarly reference entry by a personality psychologist; reports the decline of field theory and argues for B = f(P×E)." }
  - { id: burnes-cooke-2013, tier: secondary, read: abstract, critical: true, note: "Burnes and Cooke, International Journal of Management Reviews (2013). A review of the theory's origins and fate; critical of Lewin's own topology and of force field analysis. Burnes is a leading Lewin scholar and broadly sympathetic to Lewin." }
  - { id: forsyth-burnette-2005, tier: secondary, read: full-text, note: "Forsyth and Burnette, history of group research (2005). Scholarly secondary source; shows how field theory was carried into the study of groups." }
claims:
  - { claim: "Lewin characterized field theory as a method of analyzing causal relations and building scientific constructs.", source: lewin-1951, location: "p. 45 (ch. 3, Defining the Field at a Given Time, 1943)", excerpt: "Field theory is probably best characterized as a method", read: excerpt }
  - { claim: "Lewin's basic statement is that behavior must be derived from the totality of coexisting facts.", source: lewin-1951, location: "p. 25", excerpt: "behavior has to be derived from a totality of coexisting facts", read: excerpt }
  - { claim: "These coexisting facts form a dynamic field in which the state of each part depends on every other part.", source: lewin-1951, location: "p. 25", excerpt: "the state of any part of this field depends on every other part of the field", read: excerpt }
  - { claim: "Lewin treated person and environment in his formula for behavior as interdependent variables.", source: lewin-1951, location: "p. 26", excerpt: "P and E in this formula are interdependent variables", read: excerpt }
  - { claim: "Behavior or change in a psychological field depends only on the field at that time.", source: lewin-1951, location: "p. 45", excerpt: "Any behavior or any other change in a psychological field depends only upon the psychological field at that time.", read: excerpt }
  - { claim: "Lewin noted that physical force is a directed entity, a vector, and argued that vector-like psychological constructs are not metaphysical.", source: lewin-1951, location: "p. 27", excerpt: "physical force is a directed entity, a vector", read: excerpt }
  - { claim: "Lewin drew on Cassirer's history of qualitative and quantitative approaches in physics and chemistry.", source: lewin-1951, location: "p. 30", excerpt: "E. Cassirer has given a detailed historical description of controversies", read: excerpt }
  - { claim: "The title page of the 1951 collection names Lewin as director of the Research Center for Group Dynamics, Massachusetts Institute of Technology.", source: lewin-1951, location: "title page", excerpt: "Kurt Lewin, Director, Research Center for Group Dynamics, Massachusetts Institute of Technology", read: excerpt }
  - { claim: "The 1951 collection was edited by Dorwin Cartwright.", source: lewin-1951, location: "title page", excerpt: "Edited by DORWIN CARTWRIGHT", read: excerpt }
  - { claim: "The 1951 collection includes Lewin's papers Constructs in Field Theory (1944) and Defining the Field at a Given Time (1943).", source: lewin-1951, location: "table of contents, chapters 2 and 3", excerpt: "Defining the 'Field at a Given Time'", read: excerpt }
  - { claim: "Field theory is a conceptual model of human behavior developed by Kurt Lewin, who was closely allied with the Gestalt psychologists.", source: britannica-field-theory, location: "opening paragraph", excerpt: "closely allied with the Gestalt psychologists", read: full-text }
  - { claim: "Like the Gestalt psychologists, Lewin borrowed the concept of the field from physics, positing a psychological field or life space.", source: britannica-field-theory, location: "second paragraph", excerpt: "From physics he (like the Gestaltists) borrowed the concept of the field", read: full-text }
  - { claim: "Lewin adapted topology to map goals and paths within regions of the life space.", source: britannica-field-theory, location: "second paragraph", excerpt: "to map the spatial relationships of goals and solutions contained in regions within a life space", read: full-text }
  - { claim: "In the theory a tension, or need, stimulates activity that restores equilibrium with the environment.", source: britannica-field-theory, location: "second paragraph", excerpt: "a tension (need) will stimulate locomotion (activity) to reinstate the equilibrium", read: full-text }
  - { claim: "Lewin's theory went beyond Gestalt perception studies to stress needs, personality, and motivating forces.", source: britannica-field-theory, location: "opening paragraph", excerpt: "his theory emphasized an individual’s needs, personality, and motivating forces", read: full-text }
  - { claim: "Lewin carried field theory into social psychology through his theory of group dynamics.", source: britannica-field-theory, location: "closing sentence", excerpt: "Lewin adapted his field theory to the area of social psychology through his theory of group dynamics.", read: full-text }
  - { claim: "Unlike Newtonian mechanics, field theory holds that forces exist in a field even where no particles are present.", source: kihlstrom-2019, location: "section on field theory", excerpt: "But field theory asserts that these forces exist even when there are no particles present in the field.", read: full-text }
  - { claim: "Lewin's dissertation was supervised by Carl Stumpf in Berlin, and he joined the emerging Gestalt school.", source: kihlstrom-2019, location: "biographical section", excerpt: "soon joined them in the emerging school known as Gestalt psychology.", read: full-text }
  - { claim: "Kihlstrom defines the life space as the totality of person and environment acting interdependently.", source: kihlstrom-2019, location: "section on field theory", excerpt: "the totality of the person (P) and the environment (E), which act in an interdependent manner", read: full-text }
  - { claim: "Kihlstrom argues that the formula is properly written B = f(P×E), not as a sum.", source: kihlstrom-2019, location: "section on field theory", excerpt: "the proper formulation of Lewin's Grand Truism is not B = f(P, E) or B = f(P + E) but rather B = f (PxE)", read: full-text }
  - { claim: "Lewin found standard topology too static and invented a version he called hodology.", source: kihlstrom-2019, location: "section on topology", excerpt: "Lewin himself found standard topology too static for his purposes", read: full-text }
  - { claim: "Kihlstrom writes that field theory never really took hold in personality psychology.", source: kihlstrom-2019, location: "closing section", excerpt: "field theory never really took hold within the psychology of personality;", read: full-text }
  - { claim: "One of Lewin's own students declared field theory moribund in social psychology.", source: kihlstrom-2019, location: "closing section", excerpt: "even in social psychology, it has been declared moribund by one of Lewin's own students", read: full-text }
  - { claim: "The field theory chapter was dropped from the third edition of the Handbook of Social Psychology in 1985.", source: kihlstrom-2019, location: "closing section", excerpt: "the chapter was dropped in the third edition (1985).", read: full-text }
  - { claim: "Köhler faulted Hull for hardly ever using the concepts of field physics.", source: kohler-1959, location: "p. 733", excerpt: "he hardly ever used the concepts characteristic of field physics.", read: full-text }
  - { claim: "Köhler identified the core of modern physics with the work of Faraday and Maxwell.", source: kohler-1959, location: "p. 733", excerpt: "the core of modern physics as developed by Faraday and Maxwell had no influence on his system.", read: full-text }
  - { claim: "Köhler said Gestalt psychologists tend to interpret motivation in terms of forces.", source: kohler-1959, location: "p. 733", excerpt: "Gestalt psychologists are, therefore, inclined to interpret motivation in terms of such forces", read: full-text }
  - { claim: "Köhler named motivation as Lewin's main concern in psychology.", source: kohler-1959, location: "p. 732", excerpt: "Motivation as just described was Kurt Lewin's main concern in psychology.", read: full-text }
  - { claim: "Interest in field theory declined after Lewin's death until force field analysis became widely used in the 1990s.", source: burnes-cooke-2013, location: "abstract", excerpt: "interest in it declined significantly until the 1990s when a variant, force field analysis, became widely used.", read: abstract }
  - { claim: "Burnes and Cooke trace field theory to gestalt psychology, topology, and Ernst Cassirer's philosophy of science.", source: burnes-cooke-2013, location: "abstract", excerpt: "the influences of gestalt psychology, topology and Ernst Cassirer's philosophy of science on its development.", read: abstract }
  - { claim: "They argue that Lewin's own mathematics-based topology, built for rigor, undermined the theory's relevance.", source: burnes-cooke-2013, location: "abstract", excerpt: "his own Lewinian mathematics-based topology in pursuit of scientific rigour resulted in the undermining of its relevance.", read: abstract }
  - { claim: "Classical Newtonian physics described phenomena as forces exerted by particles acting on each other.", source: kihlstrom-2019, location: "section on field theory", excerpt: "Classical Newtonian physics described physical phenomena in terms of forces exerted by particles acting on each other", read: full-text }
  - { claim: "Stumpf had also mentored Wolfgang Köhler and Kurt Koffka.", source: kihlstrom-2019, location: "biographical section", excerpt: "Stumpf had also been the mentor of Wolfgang Kohler and Kurt Koffka", read: full-text }
  - { claim: "Burnes and Cooke find that force field analysis has significant weaknesses in rigor compared with Lewin's original conception.", source: burnes-cooke-2013, location: "abstract", excerpt: "Lewin's original conception of field theory and shows that it has significant weaknesses in terms of rigour", read: abstract }
  - { claim: "They call for a return to Lewin's original conception based on gestalt psychology and conventional topology.", source: burnes-cooke-2013, location: "abstract", excerpt: "a return to Lewin's original conception of field theory, based on gestalt psychology and conventional topology", read: abstract }
  - { claim: "Applied to groups, the approach holds that a group exists in a social and psychological field of forces.", source: forsyth-burnette-2005, location: "p. 12", excerpt: "a group exists in a social and psychological field of forces", read: full-text }
  - { claim: "Forsyth and Burnette present B = f(P, E) as summarizing the interplay of personal and environmental factors.", source: forsyth-burnette-2005, location: "p. 12", excerpt: "Lewin's famous formula, B = f (P, E), summarizes the assumption", read: full-text }
---

## Scope plan

Concept from social psychology (Lewinian tradition, later applied in group dynamics and action research): behavior is a function of the person and the environment as one interdependent field, often written B = f(P, E) or B = f(L), with L the life space. Aliases: Lewinian field theory, topological and vector psychology, life space, "psychological field."

Leads (unverified; I saw a search listing for an archive.org text of Field Theory in Social Science, not the content): Lewin, A Dynamic Theory of Personality (1935); Principles of Topological Psychology (1936); Field Theory in Social Science, edited by Cartwright (1951); Lewin, "Frontiers in group dynamics," Human Relations, 1947.

Reviews and history: Kihlstrom's 2019 piece on Lewin (listing seen, unverified); Marrow, The Practical Theorist (1969, unverified); Burnes on Lewin's legacy in the Journal of Applied Behavioral Science. Look for critiques arguing that OD's "three-step change model" misreads Lewin (Cooke, Burnes), and for challenges to vagueness and weak testability.

Neighbors: Gestalt psychology, systems theory, force field analysis, group dynamics, ecological psychology, social field theory in sociology (Bourdieu).

Roots to check: physics field concepts (Maxwell, Faraday) and Gestalt work of Koehler and Lewin's Berlin colleagues; Cassirer's philosophy of science.

Queries: "field theory" Lewin 1951; "life space" Lewin 1936; Lewin "behavior is a function of person and environment"; Burnes Lewin legacy; Lewin field theory critique. Use OpenAlex, Crossref, APA PsycNet, Britannica, archive.org.

## Definitions compared

1. Lewin (1951, p. 45, from a 1943 paper): field theory is "best characterized as a method," namely a method of analyzing causal relations and building scientific constructs (lewin-1951). Kind: a method of analysis. Applies to: individual behavior and, in later chapters, groups. Essential features: causal analysis of the present situation; constructs; the rule that behavior depends only on the field at that time. Stability: a fixed meta-theoretical stance.
2. Lewin (1951, p. 25): behavior must be derived from a totality of coexisting facts, which form a dynamic field in which each part depends on every other part (lewin-1951). Kind: a basic statement or principle. Essential features: totality, coexistence, interdependence.
3. Britannica: a conceptual model of human behavior developed by Lewin, built on a psychological field or life space, mapped with topology, with tension and equilibrium as motive forces (britannica-field-theory). Kind: a model. Applies to: the individual, extended to groups through group dynamics. Dimensions: regions, goals, paths, attraction and repulsion. Stability: tension states change; the field shifts over time.
4. Kihlstrom (2019): Lewin's approach, in which forces operate in a field; the life space is the totality of the person and environment acting interdependently; the formula is best written B = f(P×E) (kihlstrom-2019). Kind: a theoretical approach. Applies to: the individual.
5. Forsyth and Burnette (2005): applied to groups, a group exists in a social and psychological field of forces, and B = f(P, E) summarizes the interplay of personal and environmental factors (forsyth-burnette-2005). Kind: an assumption or perspective. Applies to: groups.
6. Burnes and Cooke (2013): a theory whose development drew on gestalt psychology, topology, and Cassirer's philosophy of science, with force field analysis as a later variant (burnes-cooke-2013). Kind: a theory with practical variants. Applies to: individuals, groups, and organizational change.

Sources disagree on the kind of thing: Lewin calls it a method; Britannica calls it a model; Kihlstrom and Forsyth and Burnette treat it as a theory or approach. All agree on the core: behavior is explained by the whole present situation, person and environment together, as a set of interdependent parts.

Working definition: Field theory is Kurt Lewin's method and model for explaining the behavior of a person or group from the whole situation at a given moment: the person or group and their environment as it exists for them, treated as a set of coexisting, interdependent facts and forces.

Tests. Not circular: the definition does not use "field" or "field theory" to explain itself; it names the parts (coexisting, interdependent facts and forces). Not defined by causes or effects: it says what the theory is (a method and model with a stated object), not what led to it or what it produced. Positive: it states what the theory is, not only what it rejects. Not too broad: it is limited to Lewin's approach and to the present psychological situation, which excludes physical field theories, Bourdieu's sociological field theory, and general accounts that explain behavior from past history alone. Not too narrow: it covers both the individual life space and the group as a field of forces, and both the method reading (Lewin) and the model reading (Britannica).

## Word history

The term "field" came from physics. Britannica says Lewin, like the Gestalt psychologists, borrowed the concept of the field from physics and posited a psychological field, or life space (britannica-field-theory). In physics, the field idea differs from Newtonian mechanics: forces exist in a field even where no particles are present (kihlstrom-2019). Wolfgang Köhler, a Gestalt founder, credited Faraday and Maxwell with the core of modern physics and faulted Hull for hardly ever using the concepts of field physics (kohler-1959). Lewin himself pointed to physics as a model: a physical force is a directed entity, a vector, and he argued that psychological constructs of the same kind are not metaphysical (lewin-1951). Lewin also drew on Ernst Cassirer's history of physics and chemistry (lewin-1951). Not found: who first used the phrase "field theory" for Lewin's psychology, and the year of first use. Aliases in sources: topological psychology (kihlstrom-2019), life space for the psychological field (britannica-field-theory).

## Intellectual lineage

Lewin wrote his dissertation in Berlin under Carl Stumpf, whose students included Köhler and Koffka, and he soon joined them in the emerging Gestalt school (kihlstrom-2019). Britannica calls him closely allied with the Gestalt psychologists (britannica-field-theory). Köhler described Gestalt psychologists as inclined to interpret motivation in terms of forces, and named motivation as Lewin's main concern (kohler-1959). Burnes and Cooke trace three influences: gestalt psychology, topology, and Ernst Cassirer's philosophy of science (burnes-cooke-2013). From mathematics Lewin adapted topology to map goals and paths in the life space (britannica-field-theory). He found standard topology too static and built his own version, hodology (kihlstrom-2019).

## Historical context

Lewin worked in Berlin in the Gestalt circle, then, as a refugee from Hitler's Europe, held posts at Cornell and Iowa before MIT (kihlstrom-2019). The papers collected in Field Theory in Social Science date from the early 1940s, including "Defining the 'Field at a Given Time'" (1943) and "Constructs in Field Theory" (1944) (lewin-1951). The 1951 title page names Lewin as director of the Research Center for Group Dynamics at MIT; it does not say when he took that post (lewin-1951). The problem the theory answered, in Lewin's own framing, was how to build scientific constructs for psychology that analyze causes in the present situation (lewin-1951). Britannica places the extension of the theory to social psychology in Lewin's theory of group dynamics (britannica-field-theory).

## Development over time

Lewin's early field work concerned motivation in individuals (kohler-1959; britannica-field-theory). He adapted topology and then invented hodology (kihlstrom-2019). In the 1940s he wrote the theoretical papers later collected by Dorwin Cartwright in 1951 (lewin-1951). Lewin carried the theory into social psychology through group dynamics (britannica-field-theory); historians of group research describe a group as existing in a social and psychological field of forces (forsyth-burnette-2005). After Lewin's death interest declined (burnes-cooke-2013). Kihlstrom writes that the theory never really took hold in personality psychology, a student of Lewin declared it moribund in social psychology, and its chapter was dropped from the 1985 Handbook of Social Psychology (kihlstrom-2019). From the 1990s a variant, force field analysis, became widely used (burnes-cooke-2013).

## Scope and boundaries

Field theory applies to behavior at a given moment and to the situation as it exists for the person or group: any change in a psychological field depends only on the field at that time (lewin-1951). It covers individuals through the life space (britannica-field-theory; kihlstrom-2019) and groups through the idea of a social field of forces (forsyth-burnette-2005). It does not explain behavior directly from past events or from the physical environment as an outside observer would describe it; past and outside facts count only as they are present in the current field (lewin-1951). It is not the same as physical field theory, from which it borrowed the term (britannica-field-theory), and Lewin presented it as a method rather than a single testable hypothesis (lewin-1951).

## Neighboring concepts

Gestalt psychology: field theory grew from it, but Britannica says Lewin went beyond Gestalt work on perception to stress needs, personality, and motivating forces (britannica-field-theory). Group dynamics: the field of study through which Lewin applied field theory to social psychology; group dynamics is a research area, while field theory is the method or model behind it (britannica-field-theory; forsyth-burnette-2005). Force field analysis: a later practical variant used in change management; Burnes and Cooke treat it as distinct from, and less rigorous than, Lewin's original theory (burnes-cooke-2013). B = f(P, E): a summary formula of the theory, not the theory itself; Kihlstrom argues it should be written as a product (kihlstrom-2019). Not found: no source opened compares Lewin's field theory with Bourdieu's sociological field theory or with general systems theory.

## Theoretical fit

Field theory belongs to the Gestalt tradition in psychology (britannica-field-theory; kihlstrom-2019). It assumes that the parts of a situation are interdependent, so that the state of each part depends on every other (lewin-1951). It assumes that only present conditions determine present behavior (lewin-1951). It assumes that motivation can be described as forces with direction and strength, by analogy with vectors in physics (lewin-1951; kohler-1959). It assumes that people strive for equilibrium with their environment and that tension drives activity to restore it (britannica-field-theory).

## Mechanism, measurement, and practice

Mechanism: a need sets up a tension; the tension drives locomotion, or activity, toward a goal until equilibrium returns (britannica-field-theory). Behavior is a function of the person and the environment, which are interdependent (lewin-1951); Kihlstrom argues the relation is multiplicative, B = f(P×E) (kihlstrom-2019). Representation: Lewin mapped goals, regions, and paths with topology, and later with hodology (britannica-field-theory; kihlstrom-2019). Measurement: Not found as a standard instrument; Lewin framed the theory as a method for building constructs (lewin-1951). Practice: in groups, the field of forces frames how researchers study group behavior (forsyth-burnette-2005); in organizations, force field analysis is the widely used practical variant (burnes-cooke-2013).

## Evidence

Not found: no meta-analysis or systematic test of field theory as a whole was found in the sources opened. Searched OpenAlex, Britannica, the Kihlstrom entry, and Burnes and Cooke. The sources treat field theory as a method and framework rather than a single testable hypothesis (lewin-1951). The evidence available is about its use and fate: it did not take hold in personality psychology and was declared moribund in social psychology (kihlstrom-2019), and its practical variant lacks rigor in the view of Burnes and Cooke (burnes-cooke-2013).

## Downstream consequences

Field theory led into group dynamics, through which Lewin carried it into social psychology (britannica-field-theory), and into the view of groups as fields of forces in group research (forsyth-burnette-2005). Its best known later form is force field analysis, which became widely used from the 1990s (burnes-cooke-2013). The formula B = f(P, E) survives as a summary of the interplay of person and environment (forsyth-burnette-2005), called Lewin's Grand Truism by Kihlstrom (kihlstrom-2019). Not found: sources opened on its spread into everyday or OD practice language beyond force field analysis.

## Debates and critiques

Rigor versus relevance: Burnes and Cooke argue that Lewin's effort to build his own mathematics-based topology for the sake of rigor undermined the theory's relevance. They call for a return to the original basis in gestalt psychology and conventional topology (burnes-cooke-2013). Kihlstrom reports that Lewin found standard topology too static and invented hodology (kihlstrom-2019). Decline: field theory never really took hold in personality psychology, was declared moribund by one of Lewin's students, and lost its Handbook chapter in 1985 (kihlstrom-2019). Formula: Kihlstrom argues that B = f(P, E) is better written B = f(P×E) (kihlstrom-2019). Practice: Burnes and Cooke find weaknesses in the rigor of force field analysis (burnes-cooke-2013). Not read: Ivan London's 1944 critique of psychologists' use of physics and mathematics concepts (Psychological Review 51(5), DOI 10.1037/h0060199) could not be opened.

## Open questions

- Who first used the phrase "field theory" for Lewin's psychology, and in what year.
- The year the theory was introduced; Lewin's 1930s books (A Dynamic Theory of Personality, Principles of Topological Psychology) were not opened.
- The identity of the student who called the theory moribund (Kihlstrom cites Deutsch, 1968, which was not opened).
- How Lewin's field theory relates to Bourdieu's field theory in sociology.
- The content of London's 1944 critique.

## Proposed links and relations

- originators: person:kurt-lewin (britannica-field-theory; kihlstrom-2019).
- related: concept:group-dynamics (britannica-field-theory), method:force-field-analysis (burnes-cooke-2013), concept:gestalt-psychology (britannica-field-theory), work:field-theory-in-social-science (lewin-1951), person:dorwin-cartwright (lewin-1951).
- Body links: person:kurt-lewin, concept:gestalt-psychology, concept:group-dynamics, method:force-field-analysis, person:dorwin-cartwright, organization:research-center-for-group-dynamics.
