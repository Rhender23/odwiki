// Most-wanted pages: planned entries that published entries already point to,
// ranked by how many point to them. Shared by the link report and the topic picker.
import fs from 'node:fs';
import path from 'node:path';
import { entryLinks } from './markdown.js';

export const linksOf = (e) => new Set([
  ...entryLinks(e.body),
  ...e.typeDef.relations.flatMap((r) => e[r] || []),
  ...e.related
]);

// Returns [[id, Set(fromIds)], ...], most-linked first. Ties break by position in
// docs/content-plan.md, which is ordered by how fundamental a page is.
export function mostWanted(ctx) {
  const wanted = new Map();
  for (const e of ctx.entries) {
    for (const t of linksOf(e)) {
      if (ctx.byId.has(t) || !ctx.planned.has(t)) continue;
      if (!wanted.has(t)) wanted.set(t, new Set());
      wanted.get(t).add(e.id);
    }
  }
  const planText = fs.readFileSync(path.join(ctx.root, 'docs/content-plan.md'), 'utf8');
  const planPos = (id) => { const i = planText.indexOf(id + ','); return i < 0 ? planText.indexOf(id) : i; };
  return [...wanted.entries()].sort((a, b) => b[1].size - a[1].size || planPos(a[0]) - planPos(b[0]));
}
