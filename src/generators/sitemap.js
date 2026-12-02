// sitemap.xml with accurate last-modified dates.
export default function sitemap(ctx) {
  const s = ctx.site;
  const urls = [
    { loc: '/', lastmod: ctx.buildDate },
    ...ctx.entries.map((e) => ({ loc: e.url, lastmod: e.updated })),
    ...ctx.pages.map((p) => ({ loc: p.url, lastmod: p.updated }))
  ];
  const seen = new Set(ctx.entries.map((e) => `/${e.typeDef.folder}/`));
  for (const folder of seen) urls.push({ loc: folder, lastmod: ctx.buildDate });
  const body = urls.map((u) => `  <url><loc>${s.url}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  ctx.write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
}
