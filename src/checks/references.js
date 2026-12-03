// Every relation, related entry, and [[link]] must point to a published entry
// or to a planned entry listed in docs/content-plan.md.
import { entryLinks } from '../lib/markdown.js';

export default function references(ctx) {
  const problems = [];
  for (const e of ctx.entries) {
    const targets = [...e.typeDef.relations.flatMap((r) => e[r] || []), ...e.related, ...entryLinks(e.body)];
    for (const t of targets) {
      if (ctx.byId.has(t) || ctx.planned.has(t)) continue;
      problems.push(`${e.file}: links to "${t}", which is not published and not in docs/content-plan.md`);
    }
  }
  return problems;
}
