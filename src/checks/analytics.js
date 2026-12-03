// When analytics is on, the privacy page must say so. Keeps the site honest
// with visitors whenever the analytics setting changes.
export default function analytics(ctx) {
  if (!ctx.site.analytics?.enabled) return [];
  const privacy = (ctx.pages || []).find((p) => p.slug === 'privacy');
  if (!privacy || !/Cloudflare Web Analytics/.test(privacy.body)) {
    return ['pages/privacy.md: analytics is enabled in config/site.json, but the privacy page does not mention Cloudflare Web Analytics'];
  }
  return [];
}
