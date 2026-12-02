// Home page.
import { layout } from '../render/layout.js';
import { types } from '../schemas/types.js';
import { escapeHtml as esc } from '../lib/markdown.js';
import { websiteLd } from '../lib/jsonld.js';

const card = (e) => `<li class="card"><span class="type-label">${esc(e.typeDef.label)}</span><h3><a href="${e.url}">${esc(e.title)}</a></h3><p>${esc(e.summary)}</p></li>`;

export default function homePage(ctx) {
  const s = ctx.site;
  const recent = [...ctx.entries].sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title)).slice(0, 6);
  const sections = Object.values(types).map((t) => {
    const n = ctx.entries.filter((e) => e.typeDef === t).length;
    return `<li class="card"><h3><a href="/${t.folder}/">${esc(t.labelPlural)}</a></h3><p>${esc(t.intro)} ${n} ${n === 1 ? 'entry' : 'entries'}.</p></li>`;
  }).join('');

  const body = `
<section class="hero">
  <h1>${esc(s.tagline)}</h1>
  <p class="lede">The OD Wiki documents the people, ideas, methods, and institutions of Organization Development, with every claim linked to its source. It is written for practitioners and students, and structured for the machines that increasingly answer their questions.</p>
  <form class="hero-search" action="/search/" method="get" role="search">
    <input type="search" name="q" aria-label="Search the OD Wiki" placeholder="Search people, concepts, and methods">
    <button type="submit">Search</button>
  </form>
</section>
<section aria-labelledby="browse-title">
  <h2 id="browse-title">Browse the field</h2>
  <ul class="card-grid">${sections}</ul>
</section>
<section aria-labelledby="recent-title">
  <div class="section-head"><h2 id="recent-title">Recently updated</h2><a href="/feed.xml">Updates feed</a></div>
  <ul class="card-grid">${recent.map(card).join('')}</ul>
</section>
<section class="machine-note" aria-labelledby="machines-title">
  <h2 id="machines-title">For machines and researchers</h2>
  <p>Every entry is available as Markdown and JSON, with structured data and stable identifiers. Start with <a href="/llms.txt">llms.txt</a> or read <a href="/for-machines/">For machines</a>.</p>
</section>`;
  ctx.write('/', layout(ctx, { title: s.name, description: s.description, path: '/', body, jsonLd: [websiteLd(ctx)], current: '/', searchable: false }));
}
