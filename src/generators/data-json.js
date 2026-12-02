// Open data: one JSON file per entry, one per section, all entries, and the graph.
import { types } from '../schemas/types.js';
import { entryData } from '../lib/serialize.js';

export default function dataJson(ctx) {
  const s = ctx.site;
  const meta = { publisher: s.publisher.name, license: s.license.url, generated: ctx.buildDate, source: s.url };
  const all = ctx.entries.map((e) => entryData(ctx, e));

  for (const e of ctx.entries) {
    ctx.write(`/data/entries/${e.type}/${e.slug}.json`, JSON.stringify({ ...meta, entry: entryData(ctx, e) }, null, 2));
  }
  for (const [key, def] of Object.entries(types)) {
    const items = all.filter((x) => x.type === key);
    ctx.write(`/data/${def.folder}.json`, JSON.stringify({ ...meta, type: key, count: items.length, entries: items }, null, 2));
  }
  ctx.write('/data/entries.json', JSON.stringify({ ...meta, count: all.length, entries: all }, null, 2));

  const nodes = ctx.entries.map((e) => ({ id: e.id, type: e.type, title: e.title, url: `${s.url}${e.url}` }));
  ctx.write('/data/graph.json', JSON.stringify({ ...meta, nodes, edges: ctx.graph.edges }, null, 2));
}
