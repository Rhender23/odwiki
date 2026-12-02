// Built-site check for baseline accessibility (WCAG 2.2 AA groundwork):
// page language, one h1, no skipped heading levels, image alt text, labeled
// form fields, and a skip link. Pair with a full audit tool before launch.
import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
}

export default function accessibility(ctx) {
  const problems = [];
  if (!fs.existsSync(ctx.dist)) return ['dist/ not found; run npm run build first'];
  for (const file of walk(ctx.dist).filter((f) => f.endsWith('.html') && !f.includes('/pagefind/'))) {
    const rel = path.relative(ctx.dist, file);
    const html = fs.readFileSync(file, 'utf8');
    if (!/<html[^>]+lang="/.test(html)) problems.push(`${rel}: missing <html lang>`);
    const h1s = (html.match(/<h1[\s>]/g) || []).length;
    if (h1s !== 1) problems.push(`${rel}: has ${h1s} <h1> elements (needs exactly 1)`);
    const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    for (let i = 1; i < levels.length; i++) {
      if (levels[i] > levels[i - 1] + 1) { problems.push(`${rel}: heading jumps from h${levels[i - 1]} to h${levels[i]}`); break; }
    }
    for (const img of html.match(/<img\b[^>]*>/g) || []) {
      if (!/\balt="/.test(img)) problems.push(`${rel}: image without alt text`);
    }
    for (const input of html.match(/<input\b[^>]*>/g) || []) {
      if (/type="hidden"/.test(input)) continue;
      const id = (input.match(/\bid="([^"]+)"/) || [])[1];
      if (!/aria-label="/.test(input) && !(id && html.includes(`for="${id}"`))) problems.push(`${rel}: form field without a label`);
    }
    if (!html.includes('class="skip-link"')) problems.push(`${rel}: missing skip link`);
  }
  return problems;
}
