// Fields shared by every entry type. Change a shared field here once;
// every type schema extends this base.
import { z } from 'zod';

export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'lowercase-hyphenated slug');
export const entryId = z.string().regex(/^[a-z]+:[a-z0-9]+(?:-[a-z0-9]+)*$/, 'id like "person:kurt-lewin"');
export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD');
export const year = z.number().int().min(1500).max(2100);

export const source = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  type: z.enum(['book', 'article', 'chapter', 'web', 'report', 'archive', 'dataset']),
  authors: z.array(z.string().min(1)).default([]),
  editors: z.array(z.string().min(1)).default([]),   // for edited works with no named author; do not write "(ed.)" in authors
  year: year,
  title: z.string().min(1),
  container: z.string().optional(),      // journal or edited volume
  publisher: z.string().optional(),
  volume: z.string().optional(),
  issue: z.string().optional(),
  pages: z.string().optional(),
  doi: z.string().regex(/^10\.\d{4,9}\/\S+$/).optional(),
  url: z.string().url().optional(),
  accessed: isoDate.optional(),
  verified: z.boolean().default(false),  // true once a check confirmed it exists and supports the claim
  // What the writer actually opened and read. Only what was read may support a claim.
  // full-text: the whole work or page; abstract: the published abstract;
  // excerpt: a quoted or previewed section; catalog-record: bibliographic data only
  // (supports author, title, year, and publication facts, nothing more).
  consulted: z.enum(['full-text', 'abstract', 'excerpt', 'catalog-record']).optional()
}).strict().refine((s) => s.authors.length + s.editors.length > 0, 'a source needs at least one author or editor');

export const review = z.object({
  status: z.enum(['automated', 'human-reviewed']).default('automated'),
  last_reviewed: isoDate,
  reviewer: z.string().default('automated')
}).strict();

export const moderation = z.object({
  locked: z.boolean().default(false),     // automation must never edit a locked entry
  locked_by: z.string().optional(),
  note: z.string().optional()
}).strict().default({ locked: false });

// A gap is something an entry should say but cannot yet, because no published
// source has been found. Gaps are shown on the page so editors and readers can
// fill them. Remove a gap when the fact is added with a source.
export const gap = z.object({
  item: z.string().min(3),                // what is missing, in plain words
  field: z.string().optional(),           // the frontmatter field it would fill, if any
  note: z.string().optional()             // what was tried, or where an answer may be found
}).strict();

export const base = z.object({
  id: entryId,
  title: z.string().min(1),
  slug: slug,
  summary: z.string().min(20),
  aliases: z.array(z.string()).default([]),
  domains: z.array(z.string()).min(1).default(['od']),
  tags: z.array(z.string()).default([]),
  status: z.enum(['draft', 'published']).default('draft'),
  created: isoDate,
  updated: isoDate,
  review: review,
  moderation: moderation,
  related: z.array(entryId).default([]),
  same_as: z.array(z.string().url()).default([]),
  sources: z.array(source).default([]),
  gaps: z.array(gap).default([])
});
