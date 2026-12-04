// A blank research file for one topic. Every required section is present and
// marked TODO, so an unfinished file can never pass the gate.
import { STANDARDS, sectionsFor } from './standards.js';

const PROMPTS = {
  'Scope plan': 'Filled in by the scoper: candidate key works, queries to run, nearest neighbor concepts, aliases, likely originators.',
  'Definitions compared': 'Every major definition, side by side and attributed. For each: what kind of thing it calls the concept, what it applies to (person, group, organization), essential features, dimensions, stability. End with the working definition and why it passes the tests.',
  'Word history': 'Who coined the term, first known use, the field and meaning it was borrowed from (if any), and how the meaning shifted. Aliases and older names.',
  'Intellectual lineage': 'The earlier ideas, disciplines, and thinkers it grew from.',
  'Historical context': 'When and where it emerged, at which institutions, and what problem it was answering.',
  'Development over time': 'Key works in order, revisions, and splits.',
  'Scope and boundaries': 'Where the concept applies and where it does not.',
  'Neighboring concepts': 'How it differs from the concepts it is most often confused with.',
  'Theoretical fit': 'The theory it belongs to and the assumptions that come with it.',
  'Mechanism, measurement, and practice': 'How it works, how it has been measured, how it is used.',
  Evidence: 'What empirical support exists and how strong it is (a meta-analysis outweighs a case study).',
  'Downstream consequences': 'Later concepts, methods, and practices it led to, and its spread into everyday language.',
  'Debates and critiques': 'Competing views, each cited. Where sources disagree, say so.',
  'Open questions': 'What no source you opened can settle. These become gaps on the page.',
  'Proposed links and relations': 'Entries to link and relation fields to fill, each with the supporting source.'
};

export function researchStub({ id, kind, living = false, date }) {
  const sections = sectionsFor(kind, living);
  const std = STANDARDS[kind];
  const defTests = std?.definition
    ? `working_definition: ""\ndefinition_tests: { not_circular: fail, not_defined_by_effects_or_causes: fail, says_what_it_is_not_only_what_it_is_not: fail, not_too_broad: fail, not_too_narrow: fail }\n`
    : '';
  return `---
id: ${id}
kind: ${kind}
living: ${living}
status: in-progress
researcher_model: ""
researched: ${date}
searches: []
sources_read: []
claims: []
${defTests}---

${sections.map((s) => `## ${s}\n\nTODO${PROMPTS[s] ? `: ${PROMPTS[s]}` : ''}\n`).join('\n')}`;
}
