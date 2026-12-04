// Placeholder pages for planned entries that published entries link to (see src/lib/stubs.js).
import { layout } from '../render/layout.js';
import { breadcrumb, linkList } from '../render/components.js';
import { escapeHtml as esc } from '../lib/markdown.js';

export default function stubPages(ctx) {
  for (const s of ctx.stubs.values()) {
    // A section index exists only once an entry of that type is published.
    const hasIndex = ctx.entries.some((e) => e.type === s.typeDef.type);
    const section = hasIndex ? { label: s.typeDef.labelPlural, href: `/${s.typeDef.folder}/` } : { label: s.typeDef.labelPlural };
    const body = `
${breadcrumb([{ label: 'Home', href: '/' }, section, { label: s.title }])}
<article class="entry">
  <div class="entry-body">
    <span class="type-label">${esc(s.typeDef.label)}</span>
    <h1>${esc(s.title)}</h1>
    <p class="summary"><span class="summary-label">In progress</span>This entry is being researched and written. It will be published here once it meets the OD Wiki's sourcing standards.</p>
    <section class="relations" aria-labelledby="mentioned-in"><h2 id="mentioned-in">Mentioned in</h2>${linkList(ctx, [...s.mentionedIn])}</section>
  </div>
</article>`;
    ctx.write(s.url, layout(ctx, { title: `${s.title} (in progress)`, path: s.url, body, noindex: true, searchable: false, current: `/${s.typeDef.folder}/` }));
  }
}
