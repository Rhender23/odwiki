// Workflow command line. One tool, small subcommands, each a thin wrapper over
// the modules in src/workflow/. Run: npm run workflow -- <command> [args]
//   pick [N] [--rework]   choose the next topics and open research files
//   status                show every topic's stage
//   lint <id...>          check research and entry (no review needed)
//   review <id...>        open a review file with current hashes, verdict pending
//   publish [id...]       publish every draft that passes the gate
//   graduate              remove entries from the legacy list once they pass
import fs from 'node:fs';
import path from 'node:path';
import { loadContext } from '../lib/load.js';
import { buildGraph } from '../lib/graph.js';
import { types } from '../schemas/types.js';
import { pick } from '../workflow/pick.js';
import { moveToBuilt } from '../workflow/plan.js';
import { gateProblems } from '../workflow/gate.js';
import { entryHash } from '../workflow/hash.js';
import { researchPath, reviewPath, readFile, researchSchema, reviewSchema, workflowConfig, legacyIds } from '../workflow/files.js';

const [cmd = 'status', ...rest] = process.argv.slice(2);
const flags = rest.filter((a) => a.startsWith('--'));
const args = rest.filter((a) => !a.startsWith('--'));
const ctx = loadContext({ includeDrafts: true });
buildGraph(ctx);
const cfg = workflowConfig(ctx.root);
const today = new Date().toISOString().slice(0, 10);
const entryOf = (id) => ctx.allEntries.find((e) => e.id === id);
const need = (id) => { const e = entryOf(id); if (!e) { console.error(`No entry file for ${id} (draft it at content/<folder>/<slug>.md first).`); process.exitCode = 1; } return e; };

function stageOf(id) {
  const [kind, slug] = id.split(':');
  const def = types[kind];
  const e = entryOf(id);
  const research = readFile(path.join(ctx.root, 'research', def.folder, `${slug}.md`), researchSchema);
  if (e?.status === 'published') return legacyIds(ctx.root).has(id) ? 'published (legacy, not yet reworked)' : 'published';
  if (!e) return research.exists && research.data?.status === 'complete' ? 'researched' : 'stub';
  const review = readFile(reviewPath(ctx.root, e), reviewSchema);
  if (!review.exists) return 'drafted (needs review)';
  if (review.data?.verdict === 'pending') return 'in review';
  const ready = gateProblems(ctx, e).length === 0;
  return ready ? 'passed review (ready to publish)' : review.data?.verdict === 'fail' ? 'failed review (needs fix)' : 'review stale or incomplete';
}

function listTopics() {
  const ids = [];
  for (const [kind, def] of Object.entries(types)) {
    const dir = path.join(ctx.root, 'research', def.folder);
    if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) ids.push(`${kind}:${f.replace(/\.md$/, '')}`);
  }
  for (const e of ctx.allEntries) if (e.status !== 'published' && !ids.includes(e.id)) ids.push(e.id);
  return ids.sort();
}

if (cmd === 'pick') {
  const n = Number(args[0]) || cfg.batchSize;
  const mode = flags.includes('--rework') ? 'rework' : 'new';
  const topics = pick(ctx, n, { mode });
  console.log(JSON.stringify({ mode, requested: n, picked: topics.length, topics }, null, 2));
} else if (cmd === 'status') {
  const rows = listTopics().map((id) => ({ id, stage: stageOf(id) }));
  const byStage = {};
  for (const r of rows) (byStage[r.stage] ||= []).push(r.id);
  for (const [stage, ids] of Object.entries(byStage)) console.log(`${stage} (${ids.length}): ${ids.join(', ')}`);
  const legacy = [...legacyIds(ctx.root)].filter((id) => entryOf(id));
  console.log(`\nLegacy entries awaiting rework: ${legacy.length}. Topics in the workflow: ${rows.length}.`);
} else if (cmd === 'lint') {
  let bad = 0;
  for (const id of args) {
    const e = need(id); if (!e) continue;
    const problems = gateProblems(ctx, e, { review: false });
    console.log(problems.length ? `x ${id}\n${problems.map((p) => `    - ${p}`).join('\n')}` : `ok ${id}: research and entry pass (review still needed)`);
    bad += problems.length ? 1 : 0;
  }
  process.exitCode = bad ? 1 : 0;
} else if (cmd === 'review') {
  for (const id of args) {
    const e = need(id); if (!e) continue;
    const research = readFile(researchPath(ctx.root, e), researchSchema);
    if (!research.exists) { console.error(`${id}: no research file`); process.exitCode = 1; continue; }
    const file = reviewPath(ctx.root, e);
    const prev = readFile(file, reviewSchema);
    const round = prev.data ? prev.data.round + 1 : 1;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, `---
id: ${id}
round: ${round}
verdict: pending
reviewed: ${today}
reviewer_model: ""
entry_hash: ${entryHash(e)}
research_hash: ${research.hash}
checks: { definition: pending, claims: pending, summary: pending, sources: pending, coverage: pending, filler: pending }
claims_checked: 0
claims_failed: 0
---

## Findings

TODO: for each failed check, say exactly what is wrong and where. For a pass, one line per check saying what was verified.
`);
    console.log(`opened review round ${round}: ${path.relative(ctx.root, file)}`);
  }
} else if (cmd === 'publish') {
  const targets = (args.length ? args.map(entryOf).filter(Boolean) : ctx.allEntries.filter((e) => e.status === 'draft'));
  const published = [];
  for (const e of targets) {
    if (e.status === 'published') continue;
    const problems = gateProblems(ctx, e);
    if (problems.length) { console.log(`not published: ${e.id}\n${problems.map((p) => `    - ${p}`).join('\n')}`); continue; }
    const file = path.join(ctx.root, e.file);
    let text = fs.readFileSync(file, 'utf8');
    text = text.replace(/^status: draft$/m, 'status: published').replace(/^updated: .*$/m, `updated: ${today}`);
    text = text.replace(/^review: \{.*\}$/m, `review: { status: automated, last_reviewed: ${today}, reviewer: automated }`);
    fs.writeFileSync(file, text);
    moveToBuilt(ctx.root, e.id);
    published.push(e.id);
    console.log(`published: ${e.id}`);
  }
  console.log(`\n${published.length} published.`);
} else if (cmd === 'graduate') {
  const file = path.join(ctx.root, cfg.legacyFile);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const keep = [];
  for (const id of data.entries) {
    const e = entryOf(id);
    const research = e && fs.existsSync(researchPath(ctx.root, e));
    if (e && research && gateProblems(ctx, e).length === 0) console.log(`graduated: ${id}`);
    else keep.push(id);
  }
  data.entries = keep;
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
  console.log(`${keep.length} legacy entries remain.`);
} else {
  console.error('Commands: pick [N] [--rework] | status | lint <id...> | review <id...> | publish [id...] | graduate');
  process.exitCode = 1;
}
