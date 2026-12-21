// Turns an entry into plain data and plain Markdown for machines.
// The Markdown twin, JSON files, and llms-full.txt all use these two functions,
// so every machine output says the same thing.
import { renderPlain } from './markdown.js';
import { formatCitation, sourceLink } from './citation.js';
import { relationLabels } from '../schemas/types.js';
import { publicBody, publicGaps, gapsHeading } from './public-text.js';

// Editors' working fields stay out of every public output.
const INTERNAL = new Set(['typeDef', 'file', 'body', 'review', 'moderation']);
const SOURCE_INTERNAL = new Set(['verified', 'consulted']);

export function entryData(ctx, e) {
  const base = ctx.site.url;
  const out = {};
  for (const [k, v] of Object.entries(e)) if (!INTERNAL.has(k)) out[k] = v;
  out.url = `${base}${e.url}`;
  out.markdown_url = `${base}${e.mdUrl}`;
  out.type_label = e.typeDef.label;
  for (const rel of [...e.typeDef.relations, 'related']) {
    out[rel] = (e[rel] || []).filter((id) => ctx.byId.has(id)).map((id) => ({ id, title: ctx.byId.get(id).title, url: `${base}${ctx.byId.get(id).url}` }));
  }
  if (e.gaps) out.gaps = publicGaps(e).map((item) => ({ item }));
  out.sources = e.sources.map((s) => ({ ...Object.fromEntries(Object.entries(s).filter(([k]) => !SOURCE_INTERNAL.has(k))), citation: formatCitation(s).replace(/\*/g, ''), link: sourceLink(s) }));
  out.license = ctx.site.license.url;
  return out;
}

export function entryMarkdown(ctx, e) {
  const s = ctx.site;
  const { text, order } = renderPlain(publicBody(e.body), ctx);
  const facts = [];
  facts.push(`- Type: ${e.typeDef.label}`);
  facts.push(`- Entry ID: ${e.id}`);
  if (e.aliases.length) facts.push(`- Also known as: ${e.aliases.join('; ')}`);
  if (e.born) facts.push(`- Born: ${e.born}`);
  if (e.died) facts.push(`- Died: ${e.died}`);
  if (e.roles?.length) facts.push(`- Roles: ${e.roles.join('; ')}`);
  if (e.founded) facts.push(`- Founded: ${e.founded}`);
  if (e.location) facts.push(`- Location: ${e.location}`);
  if (e.introduced) facts.push(`- Introduced: ${e.introduced}`);
  for (const rel of e.typeDef.relations) {
    const ids = (e[rel] || []).filter((id) => ctx.byId.has(id));
    if (ids.length) facts.push(`- ${relationLabels[rel]}: ${ids.map((id) => ctx.byId.get(id)?.title || id).join('; ')}`);
  }
  if (e.same_as.length) facts.push(`- Same as: ${e.same_as.join(' ; ')}`);

  const ordered = [...order, ...e.sources.map((x) => x.id).filter((id) => !order.includes(id))];
  const sources = ordered.map((id, i) => {
    const src = e.sources.find((x) => x.id === id);
    const link = sourceLink(src);
    return `${i + 1}. ${formatCitation(src).replace(/\*/g, '')}${link ? ` ${link}` : ''}`;
  });

  return `# ${e.title}

> ${e.summary}

${facts.join('\n')}

${text}
${e.gaps?.length ? `\n## ${gapsHeading(e)}\n\n${publicGaps(e).map((i) => `- ${i}`).join('\n')}\n` : ''}
## Sources

${sources.join('\n')}

---
Source: ${s.url}${e.url}
Publisher: ${s.name} (${s.publisher.name})
License: ${s.license.name} (${s.license.url})
Last updated: ${e.updated}.
`;
}
