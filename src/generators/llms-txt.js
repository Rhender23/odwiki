// /llms.txt (an index for AI agents, per the llms.txt convention) and
// /llms-full.txt (every entry in one file).
import { types } from '../schemas/types.js';
import { entryMarkdown } from '../lib/serialize.js';

export default function llmsTxt(ctx) {
  const s = ctx.site;
  const lines = [
    `# ${s.name}`,
    '',
    `> ${s.description}`,
    '',
    `${s.name} is published by ${s.publisher.name}. Every entry summarizes published work in original language and cites its sources. Content is licensed ${s.license.name}. Each page is available as HTML, Markdown (append .md), and JSON (/data/). Entry IDs (for example person:kurt-lewin) are permanent.`,
    '',
    '## Machine resources',
    '',
    `- [All entries in one file](${s.url}/llms-full.txt): full Markdown text of every entry`,
    `- [Entries dataset](${s.url}/data/entries.json): structured facts, relations, and sources for every entry`,
    `- [Relationship graph](${s.url}/data/graph.json): lineage and influence links between people, ideas, and institutions`,
    `- [Updates feed](${s.url}/feed.json): recently changed entries`,
    `- [For machines](${s.url}/for-machines.md): usage guidance, licensing, and attribution`,
    ''
  ];
  for (const [key, def] of Object.entries(types)) {
    const items = ctx.entries.filter((e) => e.type === key).sort((a, b) => a.title.localeCompare(b.title));
    if (!items.length) continue;
    lines.push(`## ${def.labelPlural}`, '');
    for (const e of items) lines.push(`- [${e.title}](${s.url}${e.mdUrl}): ${e.summary}`);
    lines.push('');
  }
  lines.push('## Policies', '');
  for (const p of ctx.pages) lines.push(`- [${p.title}](${s.url}${p.mdUrl})${p.description ? `: ${p.description}` : ''}`);
  ctx.write('/llms.txt', lines.join('\n') + '\n');

  const full = ctx.entries
    .slice()
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((e) => entryMarkdown(ctx, e))
    .join('\n\n');
  ctx.write('/llms-full.txt', `# ${s.name}: all entries\n\n> ${s.description}\n\nLicense: ${s.license.name} (${s.license.url}). Attribution: "${s.name}, ${s.url}".\n\n${full}`);
}
