// Relationship graph. Turns relation fields into edges, fills in the reverse
// direction (backlinks), and exposes the lineage data the bot layer publishes.
import { entryLinks } from './markdown.js';

const inverse = {
  influenced_by: 'influenced',
  influenced: 'influenced_by',
  studied_with: 'studied_with'
};

export function buildGraph(ctx) {
  const edges = [];
  const add = (from, to, rel) => {
    if (!ctx.byId.has(from) || !ctx.byId.has(to) || from === to) return;
    if (!edges.some((x) => x.from === from && x.to === to && x.rel === rel)) edges.push({ from, to, rel });
  };

  for (const e of ctx.entries) {
    for (const target of entryLinks(e.body)) add(e.id, target, 'mentions');
    for (const rel of [...e.typeDef.relations, 'related']) {
      for (const target of e[rel] || []) {
        add(e.id, target, rel);
        if (inverse[rel]) add(target, e.id, inverse[rel]);
      }
    }
  }

  const outgoing = (id, rel) => edges.filter((x) => x.from === id && (!rel || x.rel === rel)).map((x) => x.to);
  const incoming = (id) => edges.filter((x) => x.to === id && !inverse[x.rel]).map((x) => ({ from: x.from, rel: x.rel }));

  ctx.graph = { edges, outgoing, incoming };
  return ctx.graph;
}
