// Quality report: flags every place an entry needs a citation, has a gap, or
// rests on a source nobody opened. Editors and automated runs work from it.
// Writes docs/quality-report.md. Run with: npm run audit
import fs from 'node:fs';
import path from 'node:path';
import { loadContext } from '../lib/load.js';
import { analyze } from '../lib/quality.js';

const ORDER = ['citation-needed', 'gap', 'uncited', 'unconfirmed-source', 'unverified-source', 'long-sentence', 'stock-phrase'];
const LABEL = {
  'citation-needed': 'Citation needed',
  gap: 'Gaps',
  uncited: 'Uncited passages',
  'unconfirmed-source': 'Sources not confirmed by reading',
  'unverified-source': 'Unverified sources',
  'long-sentence': 'Long sentences',
  'stock-phrase': 'Stock phrases'
};

const ctx = loadContext({ includeDrafts: process.argv.includes('--drafts') });
const results = ctx.entries.map((e) => ({ e, flags: analyze(e) })).filter((r) => r.flags.length);
const totals = Object.fromEntries(ORDER.map((k) => [k, 0]));
for (const r of results) for (const f of r.flags) totals[f.kind]++;
const clean = ctx.entries.length - results.length;

const lines = [
  '# Quality report',
  '',
  `Generated ${new Date().toISOString().slice(0, 10)} by \`npm run audit\`. Do not edit by hand.`,
  '',
  `Entries: ${ctx.entries.length}. With no flags: ${clean}.`,
  '',
  '| Flag | Count |',
  '| --- | --- |',
  ...ORDER.map((k) => `| ${LABEL[k]} | ${totals[k]} |`),
  '',
  'How to clear a flag: find a published source you can open and read, cite it, and record what you read in `consulted`. If no source can be found, mark the statement `[citation needed]` or remove it, and record missing facts under `gaps`. Never fill a flag from memory.',
  '',
  '## Flags by entry',
  ''
];
for (const r of results.sort((a, b) => a.e.id.localeCompare(b.e.id))) {
  lines.push(`### \`${r.e.id}\``, '');
  for (const k of ORDER) for (const f of r.flags.filter((x) => x.kind === k)) lines.push(`- ${LABEL[k]}: ${f.text}`);
  lines.push('');
}
fs.writeFileSync(path.join(ctx.root, 'docs/quality-report.md'), lines.join('\n'));
console.log(`Quality report: ${results.length} of ${ctx.entries.length} entries flagged. ${ORDER.map((k) => `${LABEL[k]}: ${totals[k]}`).join('. ')}. Wrote docs/quality-report.md`);
