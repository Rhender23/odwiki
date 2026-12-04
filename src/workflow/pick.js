// Chooses the next topics and opens a research file for each. Pure selection
// logic, so the order of work is the same every run and never improvised.
//   1. Topics already in progress (resume before starting anything new)
//   2. Most-wanted pages (published entries already point to them)
//   3. The content plan, Phase 0 first
// Rework mode instead picks legacy entries, most-linked first.
import fs from 'node:fs';
import path from 'node:path';
import { types } from '../schemas/types.js';
import { mostWanted } from '../lib/wanted.js';
import { planOrder } from './plan.js';
import { researchStub } from './template.js';
import { legacyIds } from './files.js';

export function pick(ctx, n, { mode = 'new' } = {}) {
  const planned = planOrder(ctx.root);
  const living = new Map(planned.map((p) => [p.id, p.living]));
  const exists = (id) => {
    const [t, slug] = id.split(':');
    const def = types[t];
    return {
      research: def && fs.existsSync(path.join(ctx.root, 'research', def.folder, `${slug}.md`)),
      draft: ctx.allEntries.some((e) => e.id === id && e.status !== 'published')
    };
  };
  const ok = (id) => types[id.split(':')[0]] && !ctx.byId.has(id) && !ctx.suppressions.includes(id);

  let ids = [];
  if (mode === 'rework') {
    const legacy = legacyIds(ctx.root);
    const count = (id) => ctx.graph.edges.filter((x) => x.to === id).length;
    ids = [...legacy].filter((id) => ctx.byId.has(id)).sort((a, b) => count(b) - count(a));
  } else {
    const inProgress = [];
    for (const [t, def] of Object.entries(types)) {
      const dir = path.join(ctx.root, 'research', def.folder);
      if (!fs.existsSync(dir)) continue;
      for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
        const id = `${t}:${f.replace(/\.md$/, '')}`;
        if (ok(id)) inProgress.push(id);
      }
    }
    ids = [...inProgress, ...mostWanted(ctx).map(([id]) => id), ...planned.map((p) => p.id)].filter(ok);
  }
  const chosen = [...new Set(ids)].slice(0, n);
  const date = new Date().toISOString().slice(0, 10);
  return chosen.map((id) => {
    const [kind, slug] = id.split(':');
    const def = types[kind];
    const file = path.join(ctx.root, 'research', def.folder, `${slug}.md`);
    const state = exists(id);
    if (!state.research) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, researchStub({ id, kind, living: living.get(id) === true, date }));
    }
    return { id, kind, slug, research: path.relative(ctx.root, file), entry: `content/${def.folder}/${slug}.md`, resumed: state.research, draft: state.draft, living: living.get(id) === true };
  });
}
