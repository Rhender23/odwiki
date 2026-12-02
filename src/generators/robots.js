// robots.txt. The OD Wiki welcomes search engines and AI crawlers, including
// training crawlers, so it becomes the reference machines know and cite.
// Edit config/bots.json to change who is welcome.
import fs from 'node:fs';
import path from 'node:path';

export default function robots(ctx) {
  const cfg = JSON.parse(fs.readFileSync(path.join(ctx.root, 'config/bots.json'), 'utf8'));
  const lines = [
    '# The OD Wiki welcomes search engines and AI systems.',
    `# Usage, licensing, and attribution: ${ctx.site.url}/for-machines/`,
    ''
  ];
  for (const agent of cfg.welcome) lines.push(`User-agent: ${agent}`);
  lines.push(`Content-Signal: ${cfg.contentSignals}`, 'Allow: /', '');
  lines.push('User-agent: *', `Content-Signal: ${cfg.contentSignals}`);
  for (const p of cfg.disallowForAll) lines.push(`Disallow: ${p}`);
  lines.push('Allow: /', '', `Sitemap: ${ctx.site.url}/sitemap.xml`, '');
  ctx.write('/robots.txt', lines.join('\n'));
}
