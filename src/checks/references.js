// Every relation, related entry, and [[link]] must point to a published entry.
import { entryLinks } from '../lib/markdown.js';

export default function references(ctx) {
  const problems = [];
  for (const e of ctx.entries) {
    const targets = [...e.typeDef.relations.flatMap((r) => e[r] || []), ...e.related, ...entryLinks(e.body)];
    for (const t of targets) {
      if (!ctx.byId.has(t)) problems.push(`${e.file}: links to "${t}", which is missing, unpublished, or suppressed`);
    }
  }
  return problems;
}
