// The standard every researched entry is held to. One place defines what a
// research file must contain for each entry type. Change a rule here and the
// template, the check, and the status tool all follow.
//
// Basis: MacKenzie, Podsakoff & Podsakoff (2011) on conceptual definitions
// (kind of thing, entity, essential and distinguishing features, dimensions,
// stability, no circular or effect-based definitions) and Suddaby (2010) on
// construct clarity (definition, scope conditions, relationships to neighbors,
// coherence with a theory), plus standard source-criticism practice.

const CONCEPT = [
  'Scope plan',
  'Definitions compared',
  'Word history',
  'Intellectual lineage',
  'Historical context',
  'Development over time',
  'Scope and boundaries',
  'Neighboring concepts',
  'Theoretical fit',
  'Mechanism, measurement, and practice',
  'Evidence',
  'Downstream consequences',
  'Debates and critiques',
  'Open questions',
  'Proposed links and relations'
];

export const STANDARDS = {
  concept: { sections: CONCEPT, minSources: 4, tiers: { primary: 1, secondary: 1 }, critical: 1, minClaims: 12, minSearches: 4, definition: true },
  model: { sections: [...CONCEPT, 'Components and dimensions'], minSources: 4, tiers: { primary: 1, secondary: 1 }, critical: 1, minClaims: 12, minSearches: 4, definition: true },
  method: { sections: [...CONCEPT, 'Procedure', 'Conditions and ethics'], minSources: 4, tiers: { primary: 1, secondary: 1 }, critical: 1, minClaims: 12, minSearches: 4, definition: true },
  person: {
    sections: ['Scope plan', 'Sourced life facts', 'Education and training', 'Career and affiliations', 'Teachers, collaborators, and students', 'Contributions', 'Reception and critique', 'Open questions', 'Proposed links and relations'],
    livingSections: ['Living-person check'], minSources: 4, tiers: { primary: 1, secondary: 1 }, critical: 0, minClaims: 10, minSearches: 4
  },
  study: {
    sections: ['Scope plan', 'Design and setting', 'Findings', 'Context', 'Replications and critiques', 'Significance', 'Open questions', 'Proposed links and relations'],
    minSources: 4, tiers: { primary: 1, secondary: 1 }, critical: 1, minClaims: 10, minSearches: 4
  },
  organization: {
    sections: ['Scope plan', 'History', 'Programs and work', 'People', 'Influence', 'Current status', 'Open questions', 'Proposed links and relations'],
    minSources: 3, tiers: { primary: 1, secondary: 1 }, critical: 0, minClaims: 8, minSearches: 3
  },
  work: {
    sections: ['Scope plan', 'Context of writing', 'Argument', 'Reception', 'Citation details', 'Open questions', 'Proposed links and relations'],
    minSources: 4, tiers: { primary: 1, secondary: 1 }, critical: 0, minClaims: 8, minSearches: 3
  },
  program: {
    sections: ['Scope plan', 'Catalog facts', 'Current status', 'Open questions', 'Proposed links and relations'],
    minSources: 2, tiers: { primary: 1 }, critical: 0, minClaims: 4, minSearches: 1
  },
  listing: {
    sections: ['Scope plan', 'What the public page says', 'Status evidence', 'Open questions', 'Proposed links and relations'],
    minSources: 2, tiers: { primary: 1 }, critical: 0, minClaims: 4, minSearches: 1
  }
};

// Sections that may be short. Every other section needs real content.
export const SHORT_SECTIONS = new Set(['Open questions', 'Proposed links and relations', 'Scope plan', 'Living-person check']);
export const MIN_WORDS = 40;
export const MIN_WORDS_SHORT = 10;
export const MIN_WORDS_NOT_FOUND = 12;
export const MAX_EXCERPT_WORDS = 25;

export function sectionsFor(kind, living = false) {
  const s = STANDARDS[kind];
  if (!s) return [];
  return [...s.sections, ...(living ? s.livingSections || [] : [])];
}

// A good definition passes every one of these tests (MacKenzie et al. 2011).
export const DEFINITION_TESTS = ['not_circular', 'not_defined_by_effects_or_causes', 'says_what_it_is_not_only_what_it_is_not', 'not_too_broad', 'not_too_narrow'];
