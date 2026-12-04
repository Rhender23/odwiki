// Reads and updates docs/content-plan.md: which topics are planned, in what
// order, and moving a published ID to "Built".
import fs from 'node:fs';
import path from 'node:path';
import { types } from '../schemas/types.js';

const planFile = (root) => path.join(root, 'docs/content-plan.md');
const idRe = () => new RegExp(`\\b((?:${Object.keys(types).join('|')}):[a-z0-9]+(?:-[a-z0-9]+)*)(\\*)?`, 'g');

// Topics in build order: Phase 0, 1, 2 ... 9, then Phase 10. Skips Built and Skipped.
export function planOrder(root) {
  const text = fs.readFileSync(planFile(root), 'utf8');
  const skipped = new Set();
  const phases = [];
  for (const section of text.split(/\n(?=## )/)) {
    const head = section.split('\n')[0];
    if (/^## Skipped/.test(head)) { for (const m of section.matchAll(idRe())) skipped.add(m[1]); continue; }
    const m = head.match(/^## Phase (\d+)/);
    if (!m) continue;
    const items = [];
    for (const x of section.matchAll(idRe())) items.push({ id: x[1], living: x[2] === '*' });
    phases.push({ n: Number(m[1]), items });
  }
  phases.sort((a, b) => a.n - b.n);
  const seen = new Set();
  const out = [];
  for (const ph of phases) for (const it of ph.items) {
    if (seen.has(it.id) || skipped.has(it.id)) continue;
    seen.add(it.id);
    out.push({ ...it, phase: ph.n });
  }
  return out;
}

// Removes the ID from its phase list and adds it to "Built".
export function moveToBuilt(root, id) {
  const file = planFile(root);
  const sections = fs.readFileSync(file, 'utf8').split(/\n(?=## )/);
  const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const out = sections.map((s) => {
    if (!/^## Phase \d+/.test(s)) return s;
    return s
      .replace(new RegExp(`(?<![a-z0-9:-])${esc}\\*?(?![a-z0-9-])`, 'g'), '')
      .replace(/:\s*,\s*/g, ': ')
      .replace(/,\s*,/g, ',')
      .replace(/,\s*$/gm, '')
      .replace(/ {2,}/g, ' ');
  });
  const i = out.findIndex((s) => /^## Built/.test(s));
  if (i >= 0 && !new RegExp(`^- ${esc}$`, 'm').test(out[i])) out[i] = `${out[i].replace(/\s+$/, '')}\n- ${id}\n`;
  fs.writeFileSync(file, out.join('\n'));
}
