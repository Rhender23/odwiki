// Entry type registry. To add a type: add one block here and one template
// in src/render/templates/. Everything else (loading, validation, URLs,
// indexes, bot outputs) picks it up automatically.
import { z } from 'zod';
import { base, entryId, year } from './common.js';

const relationList = z.array(entryId).default([]);

export const types = {
  person: {
    folder: 'people',
    label: 'Person',
    labelPlural: 'People',
    jsonLd: 'Person',
    intro: 'Practitioners, scholars, and founders who shaped Organization Development.',
    schema: base.extend({
      born: year.optional(),
      died: year.optional(),
      living: z.boolean(),
      roles: z.array(z.string()).default([]),
      affiliations: relationList,
      known_for: relationList,
      influenced_by: relationList,
      influenced: relationList,
      studied_with: relationList,
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: ['affiliations', 'known_for', 'influenced_by', 'influenced', 'studied_with']
  },
  concept: {
    folder: 'concepts',
    label: 'Concept',
    labelPlural: 'Concepts',
    jsonLd: 'DefinedTerm',
    intro: 'The core ideas and terms of the field.',
    schema: base.extend({
      originators: relationList,
      introduced: year.optional(),
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: ['originators']
  },
  model: {
    folder: 'models',
    label: 'Model',
    labelPlural: 'Models',
    jsonLd: 'DefinedTerm',
    intro: 'Frameworks practitioners use to understand and change organizations.',
    schema: base.extend({
      originators: relationList,
      introduced: year.optional(),
      family: z.enum(['change-process', 'diagnostic', 'culture', 'groups', 'learning', 'leadership', 'design', 'dialogic']).optional(),
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: ['originators']
  },
  method: {
    folder: 'methods',
    label: 'Method',
    labelPlural: 'Methods',
    jsonLd: 'DefinedTerm',
    intro: 'Interventions and practices used in OD work.',
    schema: base.extend({
      originators: relationList,
      introduced: year.optional(),
      level: z.array(z.enum(['individual', 'team', 'intergroup', 'whole-system', 'structural', 'inquiry'])).default([]),
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: ['originators']
  },
  organization: {
    folder: 'organizations',
    label: 'Organization',
    labelPlural: 'Organizations',
    jsonLd: 'Organization',
    intro: 'Institutes, associations, and centers in the history of the field.',
    schema: base.extend({
      founded: year.optional(),
      dissolved: year.optional(),
      location: z.string().optional(),
      founders: relationList,
      org_status: z.enum(['active', 'merged', 'closed', 'unknown']).default('unknown'),
      website: z.string().url().optional(),
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: ['founders']
  }
};

// Human labels for relation fields, used by templates and bot outputs.
export const relationLabels = {
  affiliations: 'Affiliations',
  known_for: 'Known for',
  influenced_by: 'Influenced by',
  influenced: 'Influenced',
  studied_with: 'Studied or worked with',
  originators: 'Originated by',
  founders: 'Founders',
  related: 'Related entries'
};

export const typeByFolder = Object.fromEntries(
  Object.entries(types).map(([key, t]) => [t.folder, key])
);
