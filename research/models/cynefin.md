---
id: model:cynefin
kind: model
living: false
status: complete
researcher_model: claude-sonnet-5-6
researched: 2026-12-26
searches:
  - { where: "OpenAlex", query: "Cynefin framework critique" }
  - { where: "OpenAlex", query: "Cynefin framework review limitations" }
  - { where: "OpenAlex", query: "Kurtz Snowden Cynefin new dynamics" }
  - { where: "OpenAlex", query: "Complex acts of knowing paradox descriptive self-awareness" }
  - { where: "OpenAlex", query: "Browning Boudes narrative complexity Cynefin Weickian" }
  - { where: "web search", query: "Cynefin framework Snowden Boone; French 2015 uncertainty small worlds; critique of Cynefin" }
sources_read:
  - { id: kurtz-snowden-2003, tier: primary, read: abstract, note: "Peer-reviewed article by the framework's authors in an IBM journal; authors and publisher have a stake." }
  - { id: snowden-2002, tier: primary, read: abstract, note: "Snowden's Journal of Knowledge Management article; advocacy of the author's own approach." }
  - { id: snowden-boone-2007, tier: primary, read: abstract, note: "Practitioner article by the originator in Harvard Business Review; advocacy." }
  - { id: french-2015, tier: secondary, read: excerpt, critical: true, note: "Peer-reviewed operational research article that uses Cynefin and qualifies it; passages read through a page summarizer." }
  - { id: kempermann-2017, tier: secondary, read: full-text, note: "Peer-reviewed perspective article in neuroscience, favorable." }
  - { id: van-beurden-2013, tier: secondary, read: abstract, note: "Peer-reviewed application in health promotion, favorable." }
  - { id: wikipedia-cynefin, tier: tertiary, read: full-text, critical: true, note: "Wikipedia article; used for history, names, and reported criticisms." }
claims:
  - { claim: "Kurtz and Snowden describe Cynefin as a sense-making device for complexity.", source: kurtz-snowden-2003, location: "abstract", excerpt: "We describe the Cynefin framework, a sense-making device we have developed to help people make sense of the complexities", read: abstract }
  - { claim: "They developed it while challenging assumptions of order, rational choice, and intent in decision support and strategy.", source: kurtz-snowden-2003, location: "abstract", excerpt: "we challenge the universality of three basic assumptions prevalent in organizational decision support and strategy: assumptions of order, of rational choice, and of intent", read: abstract }
  - { claim: "It is derived from several years of action research into narrative and complexity theory in knowledge exchange, decision-making, strategy and policy-making.", source: kurtz-snowden-2003, location: "abstract", excerpt: "derived from several years of action research into the use of narrative and complexity theory in organizational knowledge exchange, decision-making, strategy", read: abstract }
  - { claim: "Kurtz and Snowden describe its use in group sense-making and discourse.", source: kurtz-snowden-2003, location: "abstract", excerpt: "its conceptual underpinnings are outlined, and its use in group sense-making and discourse is described", read: abstract }
  - { claim: "Snowden in 2002 used complex adaptive systems theory to create a sense-making model for knowledge management that draws on informal communities.", source: snowden-2002, location: "abstract", excerpt: "Complex adaptive systems theory is used to create a sense‐making model that utilises self‐organising capabilities of the informal communities", read: abstract }
  - { claim: "Snowden argued that a third generation of knowledge management challenges the orthodoxy of scientific management.", source: snowden-2002, location: "abstract", excerpt: "The third generation requires the clear separation of context, narrative and content management and challenges the orthodoxy of scientific management.", read: abstract }
  - { claim: "Snowden rejected the argument from nature of many complexity thinkers because people can create order by acts of free will.", source: snowden-2002, location: "abstract", excerpt: "the argument from nature of many complexity thinkers is rejected given the human capability to create order and predictability", read: abstract }
  - { claim: "Snowden and Boone present the framework as based on complexity science and used by executives to sort issues into five contexts.", source: snowden-boone-2007, location: "abstract", excerpt: "a new perspective on leadership and decision making that's based on complexity science. The result is the Cynefin framework", read: abstract }
  - { claim: "Simple contexts have stability and cause-and-effect relationships clear to everyone; leaders sense, categorize, respond.", source: snowden-boone-2007, location: "abstract", excerpt: "Simple contexts are characterized by stability and cause-and-effect relationships that are clear to everyone.", read: abstract }
  - { claim: "In simple contexts leaders assess facts, categorize, and respond.", source: snowden-boone-2007, location: "abstract", excerpt: "leaders must first assess the facts of a situation -that is, \"sense\" it -then categorize and respond to it", read: abstract }
  - { claim: "Complicated contexts may have multiple right answers; cause and effect is clear but not to everyone; leaders sense, analyze, respond.", source: snowden-boone-2007, location: "abstract", excerpt: "Complicated contexts may contain multiple right answers, and though there is a clear relationship between cause and effect, not everyone can see it.", read: abstract }
  - { claim: "In complicated contexts leaders sense, analyze, and respond.", source: snowden-boone-2007, location: "abstract", excerpt: "Here, leaders must sense, analyze, and respond.", read: abstract }
  - { claim: "In a complex context right answers cannot be ferreted out; patterns emerge from safe-to-fail experiments.", source: snowden-boone-2007, location: "abstract", excerpt: "instructive patterns emerge if the leader conducts experiments that can safely fail", read: abstract }
  - { claim: "In complex contexts leaders probe, then sense, then respond.", source: snowden-boone-2007, location: "abstract", excerpt: "Leaders in this context need to probe first, then sense, and then respond.", read: abstract }
  - { claim: "In chaotic contexts cause and effect are impossible to determine; a leader acts first to establish order, senses, and works toward complexity.", source: snowden-boone-2007, location: "abstract", excerpt: "a leader must first act to establish order, sense where stability is present, and then work to transform the situation from chaos to complexity", read: abstract }
  - { claim: "The relationships between cause and effect in chaos are impossible to determine because they shift constantly.", source: snowden-boone-2007, location: "abstract", excerpt: "relationships between cause and effect are impossible to determine because they shift constantly and no manageable patterns exist", read: abstract }
  - { claim: "The fifth context, disorder, applies when it is unclear which other context predominates; the way out is to break the situation into parts and assign each.", source: snowden-boone-2007, location: "abstract", excerpt: "The way out is to break the situation into its constituent parts and assign each to one of the other four realms.", read: abstract }
  - { claim: "Disorder applies when it is unclear which of the other four predominates.", source: snowden-boone-2007, location: "abstract", excerpt: "The fifth context, disorder, applies when it is unclear which of the other four contexts is predominant.", read: abstract }
  - { claim: "Cynefin was created in 1999 by Dave Snowden at IBM Global Services.", source: wikipedia-cynefin, location: "lead", excerpt: "Created in 1999 by Dave Snowden when he worked for IBM Global Services", read: full-text }
  - { claim: "Snowden began work on the model to help manage intellectual capital within IBM.", source: wikipedia-cynefin, location: "History", excerpt: "began work on a Cynefin model in 1999 to help manage intellectual capital within the company", read: full-text }
  - { claim: "Cynefin is a Welsh word usually glossed as habitat.", source: wikipedia-cynefin, location: "Name", excerpt: "Cynefin is a Welsh word meaning 'habitat', 'haunt', 'acquainted', 'familiar'.", read: full-text }
  - { claim: "Snowden uses the term for connections people have of which they may not be aware.", source: wikipedia-cynefin, location: "Name", excerpt: "the idea that we all have connections, such as tribal, religious and geographical, of which we may not be aware", read: full-text }
  - { claim: "The domain names changed: known and knowable in 2003; simple and complicated in 2007; obvious from 2014; clear as of 2015.", source: wikipedia-cynefin, location: "History", excerpt: "Kurtz & Snowden (2003) called them known, knowable, complex, and chaotic.", read: full-text }
  - { claim: "In 2007 simple and complicated replaced known and knowable.", source: wikipedia-cynefin, location: "History", excerpt: "Snowden & Boone (2007) changed known and knowable to simple and complicated.", read: full-text }
  - { claim: "Snowden used obvious from 2014 and clear as of 2015.", source: wikipedia-cynefin, location: "History", excerpt: "From 2014 Snowden used obvious in place of simple, and as of 2015 is using the term clear.", read: full-text }
  - { claim: "The Cynefin Centre began operating independently of IBM in 2004.", source: wikipedia-cynefin, location: "History", excerpt: "began operating independently of IBM in 2004.", read: full-text }
  - { claim: "The domain of confusion was also called disorder.", source: wikipedia-cynefin, location: "Confusion", excerpt: "this domain has also been known as disordered in earlier versions of the framework", read: full-text }
  - { claim: "Clear and complicated domains are ordered; complex and chaotic are unordered.", source: wikipedia-cynefin, location: "Domains", excerpt: "The domains on the right, clear and complicated, are \"ordered\": cause and effect are known or can be discovered.", read: full-text }
  - { claim: "In the unordered domains cause and effect can be deduced only with hindsight or not at all.", source: wikipedia-cynefin, location: "Domains", excerpt: "complex and chaotic, are \"unordered\": cause and effect can be deduced only with hindsight or not at all.", read: full-text }
  - { claim: "Complacency can cause a catastrophic clockwise movement from clear to chaotic.", source: wikipedia-cynefin, location: "Moving through domains", excerpt: "complacency or lack of maintenance can cause a \"catastrophic failure\": a clockwise movement from clear to chaotic", read: full-text }
  - { claim: "As knowledge increases there is a clockwise drift from chaotic through complex and complicated to clear.", source: wikipedia-cynefin, location: "Moving through domains", excerpt: "As knowledge increases, there is a \"clockwise drift\" from chaotic through complex and complicated to clear.", read: full-text }
  - { claim: "Reported criticisms: difficult and confusing, needs a more rigorous foundation, covers too limited a set of contexts.", source: wikipedia-cynefin, location: "Applications and reception", excerpt: "difficult and confusing, needs a more rigorous foundation, and covers too limited a selection of possible contexts", read: full-text }
  - { claim: "Another reported criticism is that terms such as known, knowable, sense and categorize are ambiguous.", source: wikipedia-cynefin, location: "Applications and reception", excerpt: "terms such as known, knowable, sense, and categorize are ambiguous", read: full-text }
  - { claim: "Firestone and McElroy argue Cynefin is a model of sensemaking rather than a full model of knowledge management.", source: wikipedia-cynefin, location: "Applications and reception", excerpt: "argue that Cynefin is a model of sensemaking rather than a full model of knowledge management and processing", read: full-text }
  - { claim: "The authors of that criticism are Joseph M. Firestone and Mark W. McElroy.", source: wikipedia-cynefin, location: "References", excerpt: "Firestone, Joseph M.; McElroy, Mark W. (2011). Key Issues in the New Knowledge Management.", read: full-text }
  - { claim: "French describes four spaces, Known, Knowable, Complex and Chaotic, and treats boundaries as soft.", source: french-2015, location: "p. 1638", excerpt: "These should not be thought of as providing a hard categorisation; the boundaries are soft", read: excerpt }
  - { claim: "French names the Chaotic, Complex, Knowable and Known Spaces.", source: french-2015, location: "p. 1638", excerpt: "the Chaotic, Complex, Knowable and Known Spaces.", read: excerpt }
  - { claim: "French writes that Cynefin says little that is new but gives an intuitive backdrop for discussing analytical processes.", source: french-2015, location: "p. 1638", excerpt: "Cynefin, while saying little that is new, provides an intuitive backdrop for discussing many analytical processes.", read: excerpt }
  - { claim: "French says Cynefin identifies contexts that are not entirely distinct.", source: french-2015, location: "p. 1638", excerpt: "identifies four different, but not entirely distinct contexts for inference and decision", read: excerpt }
  - { claim: "Kempermann describes Cynefin as a knowledge management concept devised for management decision making and applicable where complexity challenges insight and decision.", source: kempermann-2017, location: "abstract", excerpt: "a concept of knowledge management, originally devised to support decision making in management", read: full-text }
  - { claim: "Kempermann argued that complex problems in biomedicine are often treated as sums of solvable sub-problems and that Cynefin helps set them apart.", source: kempermann-2017, location: "abstract", excerpt: "complex problems in biomedicine are often treated as if they were actually not more than the complicated sum of solvable sub-problems", read: full-text }
  - { claim: "Kempermann wrote that a mistaken assumption of simple causality leads to inappropriate action and chaos.", source: kempermann-2017, location: "The Cynefin framework", excerpt: "Because a straightforward causality is mistakenly assumed, the conclusions and resulting actions are inappropriate, leading to chaos.", read: full-text }
  - { claim: "Van Beurden and colleagues presented Cynefin as a tool to help health promotion practitioners choose action suited to context.", source: van-beurden-2013, location: "abstract", excerpt: "there is a need for a conceptual framework that helps choose action that is appropriate to context", read: abstract }
  - { claim: "They said it can help practitioners understand complexity, identify strategies and avoid reductionist pitfalls, especially when used as a sense-making tool.", source: van-beurden-2013, location: "abstract", excerpt: "especially when used as a sense-making tool, can help practitioners understand the complexity of issues, identify appropriate strategies", read: abstract }
working_definition: "A conceptual framework for sense-making that sorts situations into five domains (clear, complicated, complex, chaotic, and confusion) by the kind of relationship between cause and effect in each."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
---


## Scope plan

**Topic:** Dave Snowden's sense-making framework that sorts situations into domains by the relation of cause and effect, from knowledge management and complexity studies.

**Aliases:** Cynefin framework; domains: clear (simple, obvious), complicated, complex, chaotic, confusion.

**Originating leads:** Kurtz and Snowden, "The new dynamics of strategy", IBM Systems Journal, 2003 (abstract opened); Snowden and Boone, "A leader's framework for decision making", HBR, 2007 (abstract opened); 1999 origin at IBM (Wikipedia; verify).

**History and critique:** History: Wikipedia. Critical: criticisms section of Wikipedia; trace its cited sources.

**Neighbors:** Stacey matrix; Weick sensemaking; contingency theory.

**Roots to check:** Welsh word; complex adaptive systems; check knowledge management (Boisot).

**Queries:** "Cynefin" critique rigor (OpenAlex); "Kurtz Snowden 2003"; "Cynefin" Boisot I-Space; "Cynefin domains revised 2020"; "Snowden IBM knowledge management 1999".

**URLs (opened while scoping):**
- https://api.openalex.org/works/W2106422035
- https://api.openalex.org/works/W2193306100
- https://en.wikipedia.org/wiki/Cynefin_framework
- https://api.openalex.org/works/W2118201758
- https://api.openalex.org/works/W7130352395

## Definitions compared

Kurtz and Snowden (2003) call it a sense-making device, used by groups, that helps people make sense of complexities once assumptions of order, rational choice and intent are relaxed. Snowden and Boone (2007) call it a framework that helps executives sort issues into five contexts defined by cause and effect. French (2015) treats it as four not entirely distinct contexts for inference and decision, with soft boundaries. Kempermann (2017) calls it a concept of knowledge management. Van Beurden and colleagues (2013) treat it as a conceptual framework that helps choose action suited to context. The accounts differ on the number of domains (four named spaces in French, five contexts in Snowden and Boone). The working definition names a framework, for sense-making by people and groups, with five domains distinguished by cause and effect. It does not use the term, does not rest on outcomes, excludes general contingency models by naming the domains, and covers the four-space version since confusion is a residual domain.

## Word history

Cynefin is a Welsh word glossed as habitat, haunt, acquainted or familiar. Snowden uses it for connections of which people may not be aware. Domain labels moved from known and knowable (2003) to simple and complicated (2007), obvious (2014) and clear (2015). The center was earlier called disorder and is also called confusion. Kempermann dates first publication to 2000; that chapter was not opened.

## Intellectual lineage

Snowden's 2002 article used complex adaptive systems theory to create a sense-making model for knowledge management, and rejected the argument from nature of many complexity thinkers. Kurtz and Snowden cite action research into narrative and complexity theory. Wikipedia names systems, complexity, network and learning theories. French links sense-making to Weick.

## Historical context

Created in 1999 by Snowden at IBM Global Services to help manage intellectual capital. The problem was decision support and strategy that assumed order, rational choice and intent, and knowledge management focused on converting tacit and explicit knowledge. The Cynefin Centre began operating independently of IBM in 2004.

## Development over time

Snowden 1999 and 2000 (not opened), Snowden 2002 in the Journal of Knowledge Management, Kurtz and Snowden 2003 in IBM Systems Journal, Snowden and Boone 2007 in Harvard Business Review. Domain names changed over 2007 to 2015. The 2003 article paired the diagram with an account of its conceptual underpinnings and group use. The 2007 article attached a response sequence to each context and described the fifth, disorder.

## Scope and boundaries

Applies to choosing how to decide and act given how cause and effect can be known. French says contexts are not entirely distinct and boundaries are soft. It is a sense-making model, not a full knowledge management model (Firestone and McElroy, as reported).

## Neighboring concepts

Not found: no opened source compares Cynefin with the Stacey matrix or contingency theory. French links sense-making to Weick; a comparison of Cynefin and Weickian models by Browning and Boudes is cited in Wikipedia but was not opened.

## Theoretical fit

Complexity science and complex adaptive systems theory, in knowledge management. Assumes that order, rational choice and intent do not always hold. Snowden rejects the argument from nature made by many complexity thinkers, holding that people can create order by free will. French warns against equating the Complex Space with complexity science, so the labels should not be read as the same thing.

## Mechanism, measurement, and practice

People place a situation in a domain, then follow the matching sequence: sense, categorize, respond; sense, analyze, respond; probe, sense, respond; act, sense, respond. Disorder is resolved by breaking the situation into parts. Not found: no measurement instrument or validity study in the sources opened.

## Evidence

Kurtz and Snowden say it derives from action research. The other sources opened are applications and discussion (health promotion, biomedicine, operational research), not tests of effect. Not found: no controlled study or meta-analysis of decisions made with Cynefin. The strength of support is therefore low for claims that using the framework changes outcomes.

## Downstream consequences

Used in policy, product development, supply chains and other work at IBM, later in emergency management, software development and health care (Wikipedia, Kempermann, van Beurden). Harvard Business Review publication in 2007 spread it beyond knowledge management. Wikipedia also reports use in health-care research, homeland security and policing, and a European Commission field guide for crises.

## Debates and critiques

French: says little that is new, though useful for discussion. Reported criticisms: difficult and confusing, needs rigor, too limited contexts, ambiguous terms. Firestone and McElroy: a model of sensemaking only. These points are reported second-hand in Wikipedia and their original publications were not opened. Kempermann counters that simplicity helps acceptance and may be an advantage.

## Open questions

Empirical test of whether using the framework improves decisions. The first publication of the framework was not opened.

## Proposed links and relations

originators: person:dave-snowden (planned); introduced 1999. No relations to other entries are supported by the sources opened.

## Components and dimensions

Five domains: clear (formerly simple, obvious; earlier known), complicated (earlier knowable), complex, chaotic, and confusion (disorder). The first two are ordered, complex and chaotic unordered. Movement between domains: clockwise drift as knowledge increases; collapse from clear to chaotic through complacency.
