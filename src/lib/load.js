// Content loader. Reads content/<folder>/*.md, validates each file against its
// type schema, and returns a context object every other module works from.
// Nothing downstream reads files directly; swap this module to change storage.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import * as yaml from 'js-yaml';
import { types } from '../schemas/types.js';
import { loadPlanned } from './planned.js';
import { buildStubs } from './stubs.js';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');

// Parse YAML with the JSON schema so dates stay strings (no silent Date conversion).
const matterOptions = {
  engines: { yaml: (s) => yaml.load(s, { schema: yaml.JSON_SCHEMA }) }
};

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
}

function formatZodError(err) {
  return err.issues.map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`).join('; ');
}

export function loadContext({ includeDrafts = false } = {}) {
  const site = readJson('config/site.json');
  const pipeline = readJson('config/pipeline.json');
  const suppressions = readJson('config/suppressions.json').entries.map((s) => s.id);
  const errors = [];
  const entries = [];

  for (const [typeKey, def] of Object.entries(types)) {
    const dir = path.join(ROOT, 'content', def.folder);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
      const rel = path.join('content', def.folder, file);
      const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      const { data, content } = matter(raw, matterOptions);
      const parsed = def.schema.safeParse(data);
      if (!parsed.success) {
        errors.push(`${rel}: ${formatZodError(parsed.error)}`);
        continue;
      }
      const e = parsed.data;
      if (!e.id.startsWith(`${typeKey}:`)) errors.push(`${rel}: id must start with "${typeKey}:"`);
      if (e.id !== `${typeKey}:${e.slug}`) errors.push(`${rel}: id must equal "${typeKey}:${e.slug}"`);
      if (file !== `${e.slug}.md`) errors.push(`${rel}: file name must be "${e.slug}.md"`);
      entries.push({
        ...e,
        type: typeKey,
        typeDef: def,
        file: rel,
        body: content.trim(),
        url: `/${def.folder}/${e.slug}/`,
        mdUrl: `/${def.folder}/${e.slug}.md`
      });
    }
  }

  // Duplicate IDs
  const seen = new Map();
  for (const e of entries) {
    if (seen.has(e.id)) errors.push(`${e.file}: duplicate id ${e.id} (also in ${seen.get(e.id)})`);
    seen.set(e.id, e.file);
  }

  const visible = entries.filter((e) =>
    !suppressions.includes(e.id) && (includeDrafts || e.status === 'published')
  );

  // Drafts do not count as built: their IDs stay planned (and keep placeholder pages) until published.
  const builtIds = new Set(visible.map((e) => e.id));
  const planned = new Set([...loadPlanned(ROOT)].filter((id) => !builtIds.has(id) && !suppressions.includes(id)));

  const ctx = {
    root: ROOT,
    planned,
    dist: path.join(ROOT, 'dist'),
    site,
    pipeline,
    suppressions,
    allEntries: entries,
    entries: visible,
    byId: new Map(visible.map((e) => [e.id, e])),
    errors
  };
  ctx.stubs = buildStubs(ctx);
  return ctx;
}

export function loadStaticPages() {
  const dir = path.join(ROOT, 'pages');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const { data, content } = matter(raw, matterOptions);
    const slug = file.replace(/\.md$/, '');
    return {
      slug,
      title: data.title,
      description: data.description || '',
      updated: data.updated,
      body: content.trim(),
      url: `/${slug}/`,
      mdUrl: `/${slug}.md`
    };
  });
}
