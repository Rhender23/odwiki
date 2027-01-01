// Search page backed by the static Pagefind index.
import { assetUrl } from '../lib/asset-url.js';
import { layout } from '../render/layout.js';
import { breadcrumb } from '../render/components.js';

export default function searchPage(ctx) {
  const body = `
${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Search' }])}
<h1>Search</h1>
<form id="search-form" class="search-form" action="/search/" method="get" role="search">
  <label for="search-input" class="type-label">Search the OD Wiki</label>
  <input id="search-input" type="search" name="q" autocomplete="off">
  <button class="button" type="submit">Search</button>
</form>
<p id="search-status" class="search-status" role="status" aria-live="polite"></p>
<ol id="search-results" class="search-results"></ol>
<script type="module" src="${assetUrl(ctx.root, '/assets/search.js')}"></script>`;
  ctx.write('/search/', layout(ctx, { title: 'Search', description: 'Search the OD Wiki.', path: '/search/', body, noindex: true, searchable: false }));
}
