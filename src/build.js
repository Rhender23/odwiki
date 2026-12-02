// Build orchestrator. Loads content, runs content checks, then runs each
// generator listed in config/pipeline.json. Generators are independent
// modules in src/generators/; add, remove, or replace them without touching this file.
import { loadContext, loadStaticPages } from './lib/load.js';
import { buildGraph } from './lib/graph.js';
import { makeWriter, resetDist } from './lib/output.js';
import { runChecks } from './check.js';

const ctx = loadContext();
ctx.pages = loadStaticPages();
ctx.buildDate = new Date().toISOString().slice(0, 10);
buildGraph(ctx);

const problems = await runChecks(ctx, ctx.pipeline.checks);
if (ctx.errors.length || problems.length) {
  for (const e of [...ctx.errors, ...problems]) console.error(`  x ${e}`);
  console.error(`\nBuild stopped: ${ctx.errors.length + problems.length} problem(s).`);
  process.exit(1);
}

resetDist(ctx.dist);
const { write, written } = makeWriter(ctx.dist);
ctx.write = write;

for (const name of ctx.pipeline.generators) {
  const mod = await import(`./generators/${name}.js`);
  await mod.default(ctx);
}

console.log(`Built ${ctx.entries.length} entries, ${ctx.pages.length} pages, ${written.length} files.`);
