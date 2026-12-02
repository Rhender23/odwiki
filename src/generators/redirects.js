// Cloudflare Pages _redirects file. Keeps old or alternate URLs working.
// Add renamed entries to config/redirects.json; permanent IDs never change,
// but slugs occasionally do.
import fs from 'node:fs';
import path from 'node:path';

export default function redirects(ctx) {
  const file = path.join(ctx.root, 'config/redirects.json');
  const rules = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).rules : [];
  const lines = rules.map((r) => `${r.from} ${r.to} ${r.status || 301}`);
  ctx.write('/_redirects', lines.join('\n') + '\n');
}
