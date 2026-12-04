// Where workflow files live and how they are read. Research and review files sit
// beside content/, not inside it, so the loader never treats them as entries.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import * as yaml from 'js-yaml';
import { z } from 'zod';
import { textHash } from './hash.js';

const matterOptions = { engines: { yaml: (s) => yaml.load(s, { schema: yaml.JSON_SCHEMA }) } };

export const workflowConfig = (root) => JSON.parse(fs.readFileSync(path.join(root, 'config/workflow.json'), 'utf8'));

export function legacyIds(root) {
  const cfg = workflowConfig(root);
  const file = path.join(root, cfg.legacyFile);
  return fs.existsSync(file) ? new Set(JSON.parse(fs.readFileSync(file, 'utf8')).entries) : new Set();
}

export const researchPath = (root, e) => path.join(root, 'research', e.typeDef.folder, `${e.slug}.md`);
export const reviewPath = (root, e) => path.join(root, 'reviews', e.typeDef.folder, `${e.slug}.md`);

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const read = z.enum(['full-text', 'abstract', 'excerpt']);
const test = z.enum(['pass', 'fail']);

export const researchSchema = z.object({
  id: z.string(),
  kind: z.string(),
  living: z.boolean().default(false),
  status: z.enum(['in-progress', 'complete']),
  researcher_model: z.string().optional(),
  researched: isoDate.optional(),
  searches: z.array(z.object({ where: z.string().min(2), query: z.string().min(2), note: z.string().optional() }).strict()).default([]),
  sources_read: z.array(z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    tier: z.enum(['primary', 'secondary', 'tertiary']),
    read,
    critical: z.boolean().default(false),
    note: z.string().min(1)
  }).strict()).default([]),
  claims: z.array(z.object({
    claim: z.string().min(8),
    source: z.string(),
    location: z.string().min(1),
    excerpt: z.string().min(3),
    read
  }).strict()).default([]),
  working_definition: z.string().optional(),
  definition_tests: z.object({
    not_circular: test,
    not_defined_by_effects_or_causes: test,
    says_what_it_is_not_only_what_it_is_not: test,
    not_too_broad: test,
    not_too_narrow: test
  }).strict().optional()
}).strict();

export const reviewSchema = z.object({
  id: z.string(),
  round: z.number().int().min(1).default(1),
  verdict: z.enum(['pending', 'pass', 'fail']),
  reviewed: isoDate.optional(),
  reviewer_model: z.string().optional(),
  entry_hash: z.string(),
  research_hash: z.string(),
  checks: z.object({
    definition: z.enum(['pending', 'pass', 'fail']),
    claims: z.enum(['pending', 'pass', 'fail']),
    summary: z.enum(['pending', 'pass', 'fail']),
    sources: z.enum(['pending', 'pass', 'fail']),
    coverage: z.enum(['pending', 'pass', 'fail']),
    filler: z.enum(['pending', 'pass', 'fail'])
  }).strict(),
  claims_checked: z.number().int().min(0),
  claims_failed: z.number().int().min(0)
}).strict();

// Reads a workflow file. Returns { exists, data, body, raw, hash, error }.
export function readFile(file, schema) {
  if (!fs.existsSync(file)) return { exists: false };
  const raw = fs.readFileSync(file, 'utf8');
  try {
    const { data, content } = matter(raw, matterOptions);
    const parsed = schema.safeParse(data);
    if (!parsed.success) return { exists: true, raw, hash: textHash(raw), error: parsed.error.issues.map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`).join('; ') };
    return { exists: true, data: parsed.data, body: content, raw, hash: textHash(raw) };
  } catch (err) {
    return { exists: true, raw, hash: textHash(raw), error: `could not parse: ${err.message}` };
  }
}

// Splits a research file body into { 'Heading': 'text' } by "## " headings.
export function sectionsOf(body) {
  const out = {};
  const parts = body.split(/^## /m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf('\n');
    const name = (nl < 0 ? part : part.slice(0, nl)).trim();
    out[name] = nl < 0 ? '' : part.slice(nl + 1).trim();
  }
  return out;
}
