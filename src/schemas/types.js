// Entry type registry. To add a type: add one block here and one template
// in src/render/templates/. Everything else (loading, validation, URLs,
// indexes, bot outputs) picks it up automatically.
import { z } from 'zod';
import { base, entryId, year, isoDate } from './common.js';

const relationList = z.array(entryId).default([]);

export const types = {
  person: {
    folder: 'people',
    label: 'Person',
    labelPlural: 'People',
    jsonLd: 'Person',
    intro: 'The founders, scholars, and practitioners who shaped Organization Development.',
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
    intro: 'Frameworks for understanding and changing organizations.',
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
  },
  study: {
    folder: 'studies',
    label: 'Study',
    labelPlural: 'Studies',
    jsonLd: 'ResearchProject',
    intro: 'The landmark research and field experiments behind the field.',
    schema: base.extend({
      researchers: relationList,
      researcher_names: z.array(z.string()).default([]),
      years: z.string().regex(/^\d{4}(–\d{4})?$/).optional(),
      setting: z.string().optional(),
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: ['researchers']
  },
  work: {
    folder: 'works',
    label: 'Work',
    labelPlural: 'Works',
    jsonLd: 'Book',
    intro: 'The books and papers that define the field.',
    schema: base.extend({
      work_kind: z.enum(['book', 'article', 'chapter', 'report']),
      authors: relationList,
      author_names: z.array(z.string()).min(1),
      published: year,
      publisher_name: z.string().optional(),
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: ['authors']
  },
  // Directory listings: current, free listings of OD conferences, networks,
  // firms, and practitioners. Approved by the owner on December 3, 2026.
  // Listings are free to appear in; each rests on a public page checked on
  // a stated date. Practitioner listings follow the living-persons policy.
  listing: {
    folder: 'directory',
    label: 'Directory listing',
    labelPlural: 'Directory',
    jsonLd: 'Organization',
    intro: 'Current Organization Development conferences, networks, firms, and practitioners. Listings are free. Each is checked against its own public page.',
    schema: base.extend({
      listing_kind: z.enum(['conference', 'network', 'firm', 'practitioner']),
      website: z.string().url(),
      location: z.string().optional(),
      hosts: relationList,
      host_name: z.string().optional(),
      listing_status: z.enum(['active', 'inactive', 'unknown']).default('unknown'),
      last_checked: isoDate,
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: ['hosts']
  },
  program: {
    folder: 'programs',
    label: 'Program',
    labelPlural: 'Programs',
    jsonLd: 'EducationalOccupationalProgram',
    intro: 'Degree and certificate programs in Organization Development.',
    schema: base.extend({
      institution: entryId.optional(),
      institution_name: z.string(),
      credential: z.string(),
      format: z.enum(['in-person', 'online', 'hybrid', 'low-residency', 'unknown']).default('unknown'),
      founded: year.optional(),
      program_status: z.enum(['active', 'closed', 'not-accepting', 'unknown']).default('unknown'),
      website: z.string().url().optional(),
      fact_sources: z.record(z.string(), z.array(z.string())).default({})
    }).strict(),
    relations: []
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
  researchers: 'Researchers',
  authors: 'Authors',
  hosts: 'Hosted by',
  related: 'Related entries'
};

export const typeByFolder = Object.fromEntries(
  Object.entries(types).map(([key, t]) => [t.folder, key])
);
