// One HTML page per published entry.
import { layout } from '../render/layout.js';
import { breadcrumb, infobox, sourcesList, relationsSection, entryMeta, pageTools, gapsSection } from '../render/components.js';
import { infoboxes } from '../render/templates.js';
import { renderHtml, escapeHtml as esc } from '../lib/markdown.js';
import { entryLd } from '../lib/jsonld.js';
import { publicBody } from '../lib/public-text.js';

export default function entryPages(ctx) {
  for (const e of ctx.entries) {
    const { html, order } = renderHtml(publicBody(e.body), ctx);
    const box = infoboxes[e.type](ctx, e);
    const body = `
${breadcrumb([{ label: 'Home', href: '/' }, { label: e.typeDef.labelPlural, href: `/${e.typeDef.folder}/` }, { label: e.title }])}
<article class="entry" data-pagefind-meta="type:${e.typeDef.label}">
  <div class="entry-body">
    <span class="type-label">${esc(e.typeDef.label)}</span>
    <h1>${esc(e.title)}</h1>
    ${e.aliases.length ? `<p class="aliases">Also known as ${e.aliases.map(esc).join(', ')}</p>` : ''}
    <p class="summary"><span class="summary-label" data-pagefind-ignore>Summary</span>${esc(e.summary)}</p>
    ${html}
    ${gapsSection(ctx, e)}
    ${relationsSection(ctx, e)}
    ${sourcesList(e, order)}
    ${entryMeta(ctx, e)}
  </div>
  <aside class="entry-aside" aria-label="Entry details" data-pagefind-ignore>
    ${infobox(box.title, box.rows)}
    ${pageTools(ctx, e)}
  </aside>
</article>`;
    ctx.write(e.url, layout(ctx, {
      title: e.title,
      description: e.summary,
      path: e.url,
      body,
      jsonLd: [entryLd(ctx, e)],
      mdUrl: e.mdUrl,
      jsonUrl: `/data/entries/${e.type}/${e.slug}.json`,
      type: 'article',
      current: `/${e.typeDef.folder}/`
    }));
  }
}
