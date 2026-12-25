---
id: model:organizational-transitions-model
kind: model
living: false
status: complete
researcher_model: claude-sonnet-5-6
researched: 2026-12-25
searches:
  - { where: "web search", query: "Beckhard Harris transition management model present state transition state future state organizational change" }
  - { where: "web search", query: "critique of Beckhard and Harris three-state transition model linear planned change limitations" }
  - { where: "web search", query: "Beckhard Harris transition state future state present state change model applied case study (PMC, ERIC, CORE)" }
  - { where: "web search", query: "ERIC Beckhard and Harris transition management transition state commitment plan activity plan school change" }
  - { where: "OpenAlex", query: "Beckhard Harris transition state; strategies for large system change; Organizational Transitions managing complex change" }
  - { where: "Crossref", query: "Beckhard Organizational transitions managing complex change" }
  - { where: "OpenAlex", query: "Lewin three steps rethinking (Cummings, Bridgman, Brown abstract)" }
  - { where: "archive.org", query: "title:(organizational transitions)" }
sources_read:
  - { id: beckhard-harris-1977, tier: primary, read: abstract, note: "The originating book was not open; only its chapter list, carried as the abstract of a 1977 index record for a review of it." }
  - { id: fung-1992, tier: secondary, read: excerpt, note: "Conference paper on school innovation, ERIC copy; quotes the first edition with a page reference. OCR text." }
  - { id: evans-1993, tier: secondary, read: excerpt, note: "Report on school restructuring, ERIC copy; cites the second edition." }
  - { id: rahschulte-2008, tier: secondary, read: excerpt, note: "Project Management Institute conference paper comparing change models; practitioner venue. Read through short quotations." }
  - { id: wikipedia-formula-for-change, tier: tertiary, read: full-text, note: "Encyclopedia article; used for publication facts and the change formula." }
  - { id: phillips-klein-2022, tier: secondary, read: full-text, critical: true, note: "Peer-reviewed comparison of 16 change models including this one; its cautions are about change models generally." }
  - { id: cummings-bridgman-brown-2016, tier: secondary, read: abstract, critical: true, note: "Historical critique of the three-step attribution to Lewin; concerns the neighbor model." }
claims:
  - { claim: "Beckhard and Harris published Organizational Transitions with Addison-Wesley in 1977, with a second edition in 1987.", source: wikipedia-formula-for-change, location: "references", excerpt: "Organizational transitions: Managing complex change . Addison-Wesley series on organization development (2nd ed.).", read: full-text }
  - { claim: "The book's chapters include defining the future state.", source: beckhard-harris-1977, location: "contents, chapter 5", excerpt: "5. Defining the Future State.", read: abstract }
  - { claim: "The book's chapters include assessing the present.", source: beckhard-harris-1977, location: "contents, chapter 6", excerpt: "6. Assessing the Present: Benchmarks for Change.", read: abstract }
  - { claim: "The book has a chapter on getting from here to there through transition management.", source: beckhard-harris-1977, location: "contents, chapter 7", excerpt: "7. Getting from Here to There: Transition Management.", read: abstract }
  - { claim: "The book has a chapter on commitment planning and strategies.", source: beckhard-harris-1977, location: "contents, chapter 9", excerpt: "9. Commitment Planning and Strategies.", read: abstract }
  - { claim: "A 1992 paper reports that, as Beckhard puts it, managing change is managing the transition state, moving from today's condition to a desired future state (1977, p. ix).", source: fung-1992, location: "PDF p. 3", excerpt: "the managing of this change process \"the transition state\" - moving from today's condition to some desired future state.", read: excerpt }
  - { claim: "Fung wrote that transition management from the present to the desired state rests on a picture of the present and a vision of the future state.", source: fung-1992, location: "PDF p. 12", excerpt: "We have to have a picture of the present as well as a vision for the future end state.", read: excerpt }
  - { claim: "Rahschulte and coauthors report that Beckhard and Harris suggested present state, transition state, and end state.", source: rahschulte-2008, location: "comparison of models", excerpt: "present state, transition state, and end state", read: excerpt }
  - { claim: "Rahschulte and coauthors set Lewin's three stages beside this model.", source: rahschulte-2008, location: "comparison of models", excerpt: "unfreezing, moving, and refreezing", read: excerpt }
  - { claim: "Evans wrote that staff must find a new goal both desirable and feasible to commit to change, citing Beckhard and Harris.", source: evans-1993, location: "PDF p. 5", excerpt: "they must find the new goal both desirable and feasible (Beckhard and Harris 1987).", read: excerpt }
  - { claim: "Evans described a group that helps manage the transition and meets regularly with the leader to monitor, pass on staff views, and plan changes, citing Beckhard and Harris.", source: evans-1993, location: "PDF p. 13", excerpt: "meets regularly with the leader to monitor the project, transmit staff views, and plan modifications (Beckhard and Harris).", read: excerpt }
  - { claim: "The group may be informal or formally chosen.", source: evans-1993, location: "PDF p. 13", excerpt: "a \"kitchen cabinet\" or a formally chosen \"advisory council\"", read: excerpt }
  - { claim: "Beckhard and Harris published a change formula in both editions; David Gleicher created it, and the 1977 edition gave Gleicher credit.", source: wikipedia-formula-for-change, location: "Attribution confusion", excerpt: "In the original 1977 version, Beckhard and Harris gave full credit to Gleicher.", read: full-text }
  - { claim: "The 1987 edition did not mention Gleicher and presented the equation as a formula for overcoming resistance.", source: wikipedia-formula-for-change, location: "Attribution confusion", excerpt: "In the second edition from 1987, they did not even mention Gleicher's name once", read: full-text }
  - { claim: "Phillips and Klein included Beckhard and Harris among the 16 change models and frameworks they analyzed.", source: phillips-klein-2022, location: "Method and Table 1", excerpt: "shows the 16 models and frameworks that we analyzed", read: full-text }
  - { claim: "Phillips and Klein reported little empirical evidence for preferring any change management model.", source: phillips-klein-2022, location: "Introduction", excerpt: "There is little empirical evidence that supports a preferred change management model", read: full-text }
  - { claim: "Phillips and Klein noted that change managers may face uncertainties a planned sequence of steps cannot address.", source: phillips-klein-2022, location: "Introduction", excerpt: "Change managers may face uncertainties that cannot be addressed by a planned sequence of steps", read: full-text }
  - { claim: "Cummings, Bridgman, and Brown argue that Lewin never developed the three-step model and that it took form after Lewin's death.", source: cummings-bridgman-brown-2016, location: "abstract", excerpt: "we argue that he never developed such a model and it took form after his death.", read: abstract }
working_definition: "A planned-change model, associated with Richard Beckhard and Reuben Harris, that describes an organizational change as movement from a present state through a transition state to a desired future state, with the transition managed as a task of its own."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
---

## Scope plan

**Topic:** A model in organization development (OD) that treats large change as movement from a present state through a managed transition state to a desired future state.

**Aliases:** Beckhard-Harris model; three-state model; present, transition, future state; organisational transitions.

**Originating leads:** Beckhard and Harris, Organizational Transitions (catalog and Wikipedia list it; editions dated 1977 and 1987; unread). Beckhard, Organization Development: Strategies and Models, 1969 (unverified).

**History and critique:** History: none found. Critical (partial): Kuipers et al. review of change management research, 2013.

**Neighbors:** Lewin's three steps; Gleicher change formula; Bridges transition model.

**Roots to check:** Check whether "transition state" borrows from Lewin or from physics or chemistry.

**Queries:** "Beckhard Harris transition state" (OpenAlex); "Organizational transitions Addison-Wesley" (Crossref); "present state future state transition management"; "Beckhard Pritchard Changing the essence"; "critique of planned change models".

**URLs (opened while scoping):**
- https://en.wikipedia.org/wiki/Richard_Beckhard
- https://en.wikipedia.org/wiki/Formula_for_change
- https://pmc.ncbi.nlm.nih.gov/articles/PMC1360903/
- https://api.openalex.org/works/W3124237733
- https://api.openalex.org/works/W2293894740 (critique of staged change accounts)

## Definitions compared

Beckhard, as quoted by Fung (1992) from the 1977 edition: managing change is managing the transition state, the move from today's condition to a desired future state. It applies to organizations and names a process. Rahschulte and coauthors (2008): a sequence of present state, transition state, and end state, set beside other phase models. Phillips and Klein (2022) treat the book as one of 16 change models and frameworks. The working definition calls it a planned-change model, names its three states and its distinctive feature (the transition managed as its own task), and excludes the change formula and phase models that lack a separately managed middle state.

## Word history

The book title is Organizational Transitions: Managing Complex Change. Sources call the middle condition the transition state and the last one the future state or end state. The label "organizational transitions model" is a descriptive title taken from the book. No opened source says where the word transition was borrowed from, or who first used the three-state wording.

## Intellectual lineage

Rahschulte and coauthors compare the model with Lewin's unfreezing, moving, and refreezing. No opened source says Beckhard and Harris derived it from Lewin. Cummings, Bridgman, and Brown dispute that Lewin ever set out the three-step model, which matters for any claim of descent.

## Historical context

The book appeared with Addison-Wesley in 1977 in its series on organization development. Its chapter list starts from environmental demands on organizations and the dynamics of organizations, then asks why change. No opened source describes the events that led the authors to write it.

## Development over time

1977: first edition. 1987: second edition, which per Wikipedia dropped the credit to Gleicher for the formula and presented it as a formula for overcoming resistance. 1992 and 1993: school change writers Fung and Evans drew on it. 2008: Rahschulte and coauthors compared it with other models. 2022: Phillips and Klein included it in a review of models.

## Scope and boundaries

The book concerns managing complex change in organizations. The opened applications concern schools (Fung, Evans) and state government business (Rahschulte, whose study was limited to it). The sources opened do not set limits on where the model applies. They also do not say how it fits small or emergent changes, so no such claim is made.

## Neighboring concepts

The change formula (Gleicher) was published in the same book but is a separate equation about conditions for change. Lewin's three stages look similar; Rahschulte and coauthors set the two side by side. Bridges wrote about the psychological transition of people, a different subject from the state of the organization; no opened source compares the two directly, so the entry does not.

## Theoretical fit

It belongs to planned change in organization development: a chosen future is defined, the present is assessed, and the move between them is managed. That is the order of the book's chapters. The sources opened do not state its theoretical assumptions beyond this.

## Mechanism, measurement, and practice

The chapter list gives the working steps: define the future state, assess the present, manage the transition, plan commitment. Evans describes a transition group that meets with the leader to monitor, pass on staff views, and plan modifications. Not found: any instrument that measures the three states.

## Evidence

Not found: any empirical test of the three-state model. Phillips and Klein report little empirical evidence for preferring any change management model. A search turned up no study of this model's effects.

## Downstream consequences

The model was taken up in writing about school change (Fung, Evans) and project management (Rahschulte). The formula in the book was popularized further by Dannemiller and Jacobs, which belongs to the formula's entry. Its spread into everyday OD language was not traced to any opened source.

## Debates and critiques

No critique aimed only at this model was found. General cautions from Phillips and Klein apply to change models as a group: thin empirical support, and uncertainties that a planned sequence cannot address. The attribution of the formula has been confused between Beckhard and Gleicher.

## Open questions

The text of either edition was not read, so the authors' own wording for the three states and their tools are unconfirmed. When the three-state scheme was first set out, and whether it predates 1977, is unsettled. No evaluation of outcomes was found.

## Proposed links and relations

originators: person:richard-beckhard, person:reuben-harris (wikipedia-formula-for-change). related: model:beckhard-harris-change-formula, model:lewins-change-model, concept:planned-change, model:bridges-transition-model. introduced is left as a gap.

## Components and dimensions

Three states: present, transition, and future (also called end state). Tasks named in the chapter list: defining the future state, assessing the present, transition management, and commitment planning. Evans adds a structure for the middle state: a group, informal or chosen, that meets with the leader during the change.

