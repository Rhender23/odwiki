// Check runner. Each check is a module in src/checks/ that returns a list of
// problems. Content checks run before every build; dist checks run on the built
// site (npm run check:dist). Add or remove checks in config/pipeline.json.
import { fileURLToPath } from 'node:url';
import { loadContext, loadStaticPages } from './lib/load.js';
import { buildGraph } from './lib/graph.js';

export async function runChecks(ctx, names) {
  const problems = [];
  for (const name of names) {
    const mod = await import(`./checks/${name}.js`);
    for (const p of await mod.default(ctx)) problems.push(`[${name}] ${p}`);
  }
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = process.argv.includes('--dist');
  const ctx = loadContext({ includeDrafts: process.argv.includes('--drafts') });
  ctx.pages = loadStaticPages();
  buildGraph(ctx);
  const names = dist ? ctx.pipeline.distChecks : ctx.pipeline.checks;
  const problems = [...(dist ? [] : ctx.errors), ...(await runChecks(ctx, names))];

  const locked = ctx.allEntries.filter((e) => e.moderation.locked).map((e) => e.id);
  if (locked.length) console.log(`Locked by moderators (automation must not edit): ${locked.join(', ')}`);

  if (problems.length) {
    for (const p of problems) console.error(`  x ${p}`);
    console.error(`\n${problems.length} problem(s).`);
    process.exit(1);
  }
  console.log(`All ${dist ? 'site' : 'content'} checks passed (${names.join(', ')}).`);
}
