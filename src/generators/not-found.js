// 404 page (Cloudflare Pages serves /404.html for missing paths).
import { layout } from '../render/layout.js';

export default function notFound(ctx) {
  const body = `
<div class="prose">
<h1>Page not found</h1>
<p>The page you requested does not exist or may have been moved or removed.</p>
<p>Try <a href="/search/">searching the OD Wiki</a> or browse <a href="/people/">people</a>, <a href="/concepts/">concepts</a>, or <a href="/methods/">methods</a>.</p>
</div>`;
  ctx.write('/404.html', layout(ctx, { title: 'Page not found', path: '/404.html', body, noindex: true, searchable: false }));
}
