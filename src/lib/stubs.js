// Placeholder pages. Every planned entry that a published entry links to gets a
// placeholder page, so no link on the site leads nowhere. A placeholder holds no
// claims: only the subject's name and the entries that mention it. Placeholders
// are noindex and stay out of search, the sitemap, feeds, llms.txt, and /data.
// When the real entry is published, it replaces the placeholder at the same URL.
import { types } from '../schemas/types.js';
import { titleFromId } from './planned.js';

const ENTRY_LINK = /\[\[([a-z]+:[a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;
const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function buildStubs(ctx) {
  const stubs = new Map();
  const add = (id, from, label) => {
    if (ctx.byId.has(id) || !ctx.planned.has(id)) return;
    const [type, slug] = id.split(':');
    const def = types[type];
    if (!def) return;
    if (!stubs.has(id)) {
      stubs.set(id, { id, type, slug, typeDef: def, title: titleFromId(id), url: `/${def.folder}/${slug}/`, mentionedIn: new Set(), stub: true });
    }
    const s = stubs.get(id);
    s.mentionedIn.add(from);
    // Prefer a label written in an entry when it is the subject's full name.
    if (label && slugify(label).startsWith(slug)) s.title = label;
  };
  for (const e of ctx.entries) {
    for (const m of e.body.matchAll(ENTRY_LINK)) add(m[1], e.id, m[2]);
    for (const r of e.typeDef.relations || []) for (const id of e[r] || []) add(id, e.id);
    for (const id of e.related || []) add(id, e.id);
  }
  return stubs;
}

// A published entry, or a placeholder for a linked planned entry.
export function lookup(ctx, id) {
  return ctx.byId.get(id) || (ctx.stubs && ctx.stubs.get(id)) || null;
}
