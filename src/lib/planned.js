// Planned entries: IDs listed in docs/content-plan.md that are not built yet.
// Entries may link to a planned ID before its page exists. The link shows as
// plain text until the page is published, then becomes a live link on the
// next build, with no edit to the linking page.
import fs from 'node:fs';
import path from 'node:path';

export const ID_PATTERN = /\b(?:person|concept|model|method|organization|study|work|program):[a-z0-9]+(?:-[a-z0-9]+)*/g;

export function loadPlanned(root) {
  const file = path.join(root, 'docs/content-plan.md');
  if (!fs.existsSync(file)) return new Set();
  const text = fs.readFileSync(file, 'utf8');
  // Everything outside the "Built" and "Skipped" sections counts as planned.
  const sections = text.split(/\n(?=## )/);
  const ids = new Set();
  for (const s of sections) {
    if (/^## (Built|Skipped)\b/.test(s)) continue;
    for (const m of s.matchAll(ID_PATTERN)) ids.add(m[0]);
  }
  return ids;
}

// "person:john-r-p-french" -> "John R P French"
const ACRONYMS = { od: 'OD', ai: 'AI', hr: 'HR', ntl: 'NTL', isodc: 'ISODC', odc: 'ODC', msod: 'MSOD', phd: 'PhD' };

export function titleFromId(id) {
  return id.split(':')[1].split('-').map((w) => ACRONYMS[w] || w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}
