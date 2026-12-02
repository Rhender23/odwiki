// Markdown copy of every entry and static page at the same path plus ".md".
import { entryMarkdown } from '../lib/serialize.js';
import { renderPlain } from '../lib/markdown.js';

export default function markdownTwins(ctx) {
  for (const e of ctx.entries) ctx.write(e.mdUrl, entryMarkdown(ctx, e));
  for (const p of ctx.pages) {
    const { text } = renderPlain(p.body, ctx);
    ctx.write(p.mdUrl, `# ${p.title}\n\n${text}\n\n---\nSource: ${ctx.site.url}${p.url}\nLicense: ${ctx.site.license.name}\n`);
  }
}
