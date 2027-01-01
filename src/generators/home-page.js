// Home page.
import { layout } from '../render/layout.js';
import { types } from '../schemas/types.js';
import { escapeHtml as esc } from '../lib/markdown.js';
import { websiteLd } from '../lib/jsonld.js';

const card = (e) => `<li class="card"><span class="type-label">${esc(e.typeDef.label)}</span><h3><a href="${e.url}">${esc(e.title)}</a></h3><p>${esc(e.summary)}</p></li>`;

// Starts collapsed. Without JavaScript the stylesheet shows all of it; site.js runs the button.
const aboutFormat = `<section class="about-format is-collapsed" id="about-format" aria-labelledby="about-format-title">
  <h2 id="about-format-title">About This Format</h2>
  <p>Unlike a static publication or traditional archive, this platform operates as a collaborative, continuously maintained knowledge base. It is structured<span class="about-format-dots" aria-hidden="true">…</span><span class="about-format-rest"> to reflect the ongoing evolution of Organization Development through three core principles:</span></p>
  <ul class="about-format-rest">
    <li><strong>Structured Cross-Linking:</strong> Entries for practitioners, methodologies, and institutions are interconnected, allowing readers to trace the lineage of ideas and examine how frameworks moved from research settings into applied practice.</li>
    <li><strong>Ongoing Maintenance:</strong> Because the field continues to evolve, pages are designed to be updated, expanded, and refined as new research, practices, and institutional developments emerge.</li>
    <li><strong>Transparent Attribution:</strong> Claims and historical milestones are anchored to cited sources, maintaining a clear record of the underlying literature and providing full revision history as entries develop.</li>
  </ul>
  <button class="show-more" type="button" aria-expanded="false" aria-controls="about-format">Show more</button>
</section>`;

export default function homePage(ctx) {
  const s = ctx.site;
  const recent = [...ctx.entries].sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title)).slice(0, 6);
  const sections = Object.values(types).filter((t) => ctx.entries.some((e) => e.typeDef === t)).map((t) => {
    const n = ctx.entries.filter((e) => e.typeDef === t).length;
    return `<li class="card"><h3><a href="/${t.folder}/">${esc(t.labelPlural)}</a></h3><p>${esc(t.intro)} ${n} ${n === 1 ? 'entry' : 'entries'}.</p></li>`;
  }).join('');

  const body = `
<section class="hero">
  <h1>${esc(s.name)}</h1>
  <p class="lede">An authoritative, ongoing record of Organization Development. Documenting the practitioners, core methodologies, and institutions defining the discipline, past and present, with cited sources.</p>
  <form class="hero-search" action="/search/" method="get" role="search">
    <input type="search" name="q" aria-label="Search the OD Wiki" placeholder="Search people, concepts, and methods">
    <button type="submit">Search</button>
  </form>
</section>
${aboutFormat}
<section aria-labelledby="browse-title">
  <h2 id="browse-title">Browse the field</h2>
  <ul class="card-grid">${sections}</ul>
</section>
<section aria-labelledby="recent-title">
  <div class="section-head"><h2 id="recent-title">Recently updated</h2><a href="/feed.xml">Updates feed</a></div>
  <ul class="card-grid">${recent.map(card).join('')}</ul>
</section>`;
  ctx.write('/', layout(ctx, { title: s.name, description: s.description, path: '/', body, jsonLd: [websiteLd(ctx)], current: '/', searchable: false }));
}
