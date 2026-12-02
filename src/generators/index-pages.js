// One listing page per entry type (/people/, /concepts/, ...).
import { layout } from '../render/layout.js';
import { breadcrumb } from '../render/components.js';
import { types } from '../schemas/types.js';
import { escapeHtml as esc } from '../lib/markdown.js';

export default function indexPages(ctx) {
  for (const [key, def] of Object.entries(types)) {
    const items = ctx.entries.filter((e) => e.type === key).sort((a, b) => a.title.localeCompare(b.title));
    const path = `/${def.folder}/`;
    const list = items.length
      ? `<ul class="entry-list">${items.map((e) => `<li><a href="${e.url}">${esc(e.title)}</a><p>${esc(e.summary)}</p></li>`).join('')}</ul>`
      : '<p>Entries in this section are being prepared.</p>';
    const body = `
${breadcrumb([{ label: 'Home', href: '/' }, { label: def.labelPlural }])}
<div class="prose">
<h1>${esc(def.labelPlural)}</h1>
<p class="lede">${esc(def.intro)}</p>
</div>
${list}
<p class="machine-note">Machine-readable: <a href="/data/${def.folder}.json">${def.folder}.json</a> lists every entry in this section with its structured facts.</p>`;
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${def.labelPlural} | ${ctx.site.name}`,
      url: `${ctx.site.url}${path}`,
      isPartOf: { '@id': `${ctx.site.url}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: items.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${ctx.site.url}${e.url}`, name: e.title }))
      }
    };
    ctx.write(path, layout(ctx, { title: def.labelPlural, description: def.intro, path, body, jsonLd: [ld], current: path, searchable: false }));
  }
}
