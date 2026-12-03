// Link report: keeps the OD Wiki's network dense as it grows.
// Writes docs/link-report.md and prints a summary. Three sections:
//   1. Most-wanted pages: planned entries ranked by how many published
//      entries already point to them. Content runs build from the top.
//   2. Unlinked mentions: an entry names another entry (title or alias) in its
//      text without linking to it. Linking runs add these links.
//   3. Weakly connected entries: fewer than 2 links in or out.
//   4. Open gaps: facts entries leave out because no source has been found.
// Run with: npm run links
import fs from 'node:fs';
import path from 'node:path';
import { loadContext } from '../lib/load.js';
import { buildGraph } from '../lib/graph.js';
import { entryLinks } from '../lib/markdown.js';
import { titleFromId } from '../lib/planned.js';

const MIN_LINKS = 2;

const ctx = loadContext();
buildGraph(ctx);

const linksOf = (e) => new Set([
  ...entryLinks(e.body),
  ...e.typeDef.relations.flatMap((r) => e[r] || []),
  ...e.related
]);

// 1. Most-wanted planned pages
const wanted = new Map();
for (const e of ctx.entries) {
  for (const t of linksOf(e)) {
    if (ctx.byId.has(t) || !ctx.planned.has(t)) continue;
    if (!wanted.has(t)) wanted.set(t, new Set());
    wanted.get(t).add(e.id);
  }
}
// Ties break by position in docs/content-plan.md, which is ordered by how fundamental a page is.
const planText = fs.readFileSync(path.join(process.cwd(), 'docs/content-plan.md'), 'utf8');
const planPos = (id) => { const i = planText.indexOf(id + ','); return i < 0 ? planText.indexOf(id) : i; };
const wantedRanked = [...wanted.entries()].sort((a, b) => b[1].size - a[1].size || planPos(a[0]) - planPos(b[0]));

// 2. Unlinked mentions
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const names = ctx.entries.map((t) => ({
  id: t.id,
  terms: [t.title, ...t.aliases].filter((n) => n.length >= 5 && /[a-z]/.test(n))
}));
const unlinked = [];
for (const e of ctx.entries) {
  if (e.moderation.locked) continue;
  const linked = linksOf(e);
  const text = e.body.replace(/\[\[[^\]]+\]\]/g, ' ').replace(/\[@[^\]]+\]/g, ' ').replace(/^#.*$/gm, ' ');
  for (const t of names) {
    if (t.id === e.id || linked.has(t.id)) continue;
    const hit = t.terms.find((n) => new RegExp(`(^|[^A-Za-z])${escapeRe(n)}([^A-Za-z]|$)`).test(text));
    if (hit) unlinked.push({ entry: e.id, file: e.file, target: t.id, term: hit });
  }
}

// 3. Weakly connected entries
const weak = ctx.entries.map((e) => {
  const out = new Set(ctx.graph.edges.filter((x) => x.from === e.id).map((x) => x.to)).size;
  const inn = new Set(ctx.graph.edges.filter((x) => x.to === e.id).map((x) => x.from)).size;
  return { id: e.id, out, inn };
}).filter((x) => x.out < MIN_LINKS || x.inn < MIN_LINKS);

// 4. Open gaps
const gaps = ctx.entries.flatMap((e) => (e.gaps || []).map((g) => ({ id: e.id, ...g })));

const lines = [
  '# Link report',
  '',
  `Generated ${new Date().toISOString().slice(0, 10)} by \`npm run links\`. Do not edit by hand.`,
  '',
  `Published entries: ${ctx.entries.length}. Planned entries: ${ctx.planned.size}. Links between entries: ${ctx.graph.edges.length}.`,
  '',
  '## Most-wanted pages',
  '',
  'Planned entries that published entries already link to, most-linked first. Content runs build these first.',
  '',
  ...(wantedRanked.length
    ? wantedRanked.map(([id, from], i) => `${i + 1}. \`${id}\` (${titleFromId(id)}): linked from ${from.size}`)
    : ['None yet.']),
  '',
  '## Unlinked mentions',
  '',
  'Entries that name another entry without linking to it. Linking runs add these links (never in locked entries).',
  '',
  ...(unlinked.length
    ? unlinked.map((u) => `- \`${u.file}\` mentions "${u.term}": link to \`${u.target}\``)
    : ['None.']),
  '',
  `## Weakly connected entries (fewer than ${MIN_LINKS} links in or out)`,
  '',
  ...(weak.length
    ? weak.map((w) => `- \`${w.id}\`: ${w.inn} in, ${w.out} out`)
    : ['None.']),
  '',
  '## Open gaps',
  '',
  'Facts that entries leave out because no published source has been found yet. Each is shown on its page under "Not yet confirmed." Editors fill these with a source, then remove the gap.',
  '',
  ...(gaps.length
    ? gaps.map((g) => `- \`${g.id}\`: ${g.item}${g.note ? ` (${g.note})` : ''}`)
    : ['None.']),
  ''
];

fs.writeFileSync(path.join(ctx.root, 'docs/link-report.md'), lines.join('\n'));
console.log(`Most-wanted: ${wantedRanked.length}. Unlinked mentions: ${unlinked.length}. Weakly connected: ${weak.length}. Open gaps: ${gaps.length}. Wrote docs/link-report.md`);
