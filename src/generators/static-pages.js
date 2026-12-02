// Renders pages/*.md (about, policies, legal) as HTML.
import { layout } from '../render/layout.js';
import { breadcrumb } from '../render/components.js';
import { renderHtml, escapeHtml as esc } from '../lib/markdown.js';

export default function staticPages(ctx) {
  for (const p of ctx.pages) {
    const { html } = renderHtml(p.body, ctx);
    const body = `
${breadcrumb([{ label: 'Home', href: '/' }, { label: p.title }])}
<div class="prose">
<h1>${esc(p.title)}</h1>
${html}
${p.updated ? `<p class="aliases">Last updated <time datetime="${p.updated}">${p.updated}</time>.</p>` : ''}
</div>`;
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: p.title,
      url: `${ctx.site.url}${p.url}`,
      description: p.description,
      isPartOf: { '@id': `${ctx.site.url}/#website` },
      dateModified: p.updated
    };
    ctx.write(p.url, layout(ctx, { title: p.title, description: p.description, path: p.url, body, jsonLd: [ld], mdUrl: p.mdUrl, current: p.url }));
  }
}
