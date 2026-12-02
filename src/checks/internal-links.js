// Built-site check: every internal link and asset reference resolves to a file in dist/.
import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
}

export default function internalLinks(ctx) {
  const problems = [];
  if (!fs.existsSync(ctx.dist)) return ['dist/ not found; run npm run build first'];
  const files = walk(ctx.dist).filter((f) => f.endsWith('.html'));
  for (const file of files) {
    const html = fs.readFileSync(file, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const url = m[1];
      if (url.startsWith('//')) continue;
      let target = path.join(ctx.dist, decodeURI(url));
      if (url.endsWith('/')) target = path.join(target, 'index.html');
      if (!fs.existsSync(target)) problems.push(`${path.relative(ctx.dist, file)}: broken link ${url}`);
    }
  }
  return [...new Set(problems)];
}
