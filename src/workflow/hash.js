// Content fingerprints. A review is valid only for the exact entry and research
// file it examined. Link markup and bookkeeping fields are left out of the
// entry hash on purpose, so linking runs never invalidate a review. Gaps are
// left out too: they list what an entry does not state, and their wording is shown
// on the page. A fact that fills a gap is a real field, which the hash still covers.
import crypto from 'node:crypto';

const IGNORED = new Set([
  'typeDef', 'file', 'url', 'mdUrl', 'type', 'body', 'status',
  'related', 'gaps', 'updated', 'review', 'moderation', 'tags', 'same_as', 'domains', 'aliases'
]);

function stable(v) {
  if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(',')}}`;
  return JSON.stringify(v);
}

export function normalizeBody(body) {
  return body
    .replace(/\[\[([a-z]+:[a-z0-9-]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([a-z]+:[a-z0-9-]+)\]\]/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

export function entryHash(e) {
  const facts = {};
  for (const [k, v] of Object.entries(e)) if (!IGNORED.has(k)) facts[k] = v;
  // An empty editors list is the schema default; leaving it out keeps reviews made before the field existed valid.
  if (Array.isArray(facts.sources)) {
    facts.sources = facts.sources.map((s) => {
      if (s && Array.isArray(s.editors) && s.editors.length === 0) { const { editors, ...rest } = s; return rest; }
      return s;
    });
  }
  return sha(stable({ facts, body: normalizeBody(e.body) }));
}

export function textHash(raw) {
  return sha(raw.replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').trim());
}
