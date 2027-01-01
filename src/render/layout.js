// Page shell: head metadata, header, footer. Every HTML page passes through here.
import { escapeHtml as esc } from '../lib/markdown.js';
import { types } from '../schemas/types.js';
import { assetUrl } from '../lib/asset-url.js';

// Cloudflare Web Analytics beacon, only when a site token is configured.
// (When Cloudflare injects the beacon automatically, no tag is needed.)
function analyticsTag(ctx) {
  const a = ctx.site.analytics;
  if (!a?.enabled || !a.token) return '';
  return `\n<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: a.token }).replace(/'/g, '')}'></script>`;
}

export function layout(ctx, { title, description = '', path, body, jsonLd = [], mdUrl = null, jsonUrl = null, type = 'website', noindex = false, searchable = true, current = '' }) {
  const s = ctx.site;
  const fullTitle = path === '/' ? `${s.name}: ${s.tagline}` : `${title} | ${s.name}`;
  const canonical = `${s.url}${path}`;
  const ld = jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
  const emptySections = new Set(Object.values(types).filter((t) => !ctx.entries.some((e) => e.typeDef === t)).map((t) => `/${t.folder}/`));
  const nav = s.nav.filter((n) => !emptySections.has(n.href)).map((n) =>
    `<li><a href="${n.href}"${current === n.href ? ' aria-current="page"' : ''}>${esc(n.label)}</a></li>`).join('');
  const footer = s.footerLinks.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join('');

  return `<!doctype html>
<html lang="${s.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${mdUrl ? `<link rel="alternate" type="text/markdown" href="${mdUrl}" title="Markdown version">` : ''}
${jsonUrl ? `<link rel="alternate" type="application/json" href="${jsonUrl}" title="Structured data">` : ''}
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<link rel="alternate" type="application/feed+json" href="/feed.json" title="${esc(s.name)} updates">
<link rel="alternate" type="application/atom+xml" href="/feed.xml" title="${esc(s.name)} updates">
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="${assetUrl(ctx.root, '/assets/tokens.css')}">
<link rel="stylesheet" href="${assetUrl(ctx.root, '/assets/site.css')}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${esc(s.name)}">
<meta name="twitter:card" content="summary">
${noindex ? '<meta name="robots" content="noindex">' : ''}
${ld}
<script src="${assetUrl(ctx.root, '/assets/site.js')}" defer></script>${s.analytics?.readingCounts ? `\n<script src="${assetUrl(ctx.root, '/assets/flow.js')}" defer></script>` : ''}${analyticsTag(ctx)}
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="/"><img class="brand-mark" src="/assets/logo.svg" alt="" width="36" height="36"><span class="brand-name">${esc(s.name)}</span></a>
    <nav class="site-nav" aria-label="Main"><ul>${nav}</ul></nav>
    <div class="header-tools">
      <form class="header-search" action="/search/" method="get" role="search">
        <input type="search" name="q" aria-label="Search the OD Wiki" placeholder="Search the OD Wiki">
      </form>
      <button class="theme-toggle" type="button" aria-label="Switch color theme" hidden>Theme</button>
    </div>
  </div>
</header>
<main id="main"${searchable ? ' data-pagefind-body' : ''}>
  <div class="wrap">
${body}
  </div>
</main>
<footer class="site-footer">
  <div class="wrap">
    <ul>${footer}</ul>
    <p>${esc(s.name)} is published by ${esc(s.publisher.name)}. Text is available under the <a href="${s.license.url}" rel="license noopener noreferrer">${esc(s.license.name)}</a> license unless otherwise noted.</p>
    <p>Entries summarize published work in our own words and link to original sources. Report an error or request a change at <a href="mailto:${s.contact.editors}">${s.contact.editors}</a>.</p>
  </div>
</footer>
</body>
</html>
`;
}
