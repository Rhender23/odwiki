// Sourcing rules: every citation resolves, every source is used, every
// structured fact names its source, and published entries meet the minimum.
import { citationOrder } from '../lib/markdown.js';

export default function citations(ctx) {
  const problems = [];
  const min = ctx.site.minSourcesPerEntry;
  for (const e of ctx.entries) {
    const ids = e.sources.map((s) => s.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    for (const d of new Set(dupes)) problems.push(`${e.file}: source id "${d}" is used twice`);

    const cited = citationOrder(e.body);
    for (const c of cited) if (!ids.includes(c)) problems.push(`${e.file}: cites [@${c}] but no source has that id`);

    const factRefs = Object.values(e.fact_sources || {}).flat();
    for (const [field, refs] of Object.entries(e.fact_sources || {})) {
      if (!(field in e)) problems.push(`${e.file}: fact_sources names "${field}", which is not a field on this entry`);
      for (const r of refs) if (!ids.includes(r)) problems.push(`${e.file}: fact "${field}" cites unknown source "${r}"`);
    }
    for (const id of ids) {
      if (!cited.includes(id) && !factRefs.includes(id)) problems.push(`${e.file}: source "${id}" is listed but never cited`);
    }
    if (e.status === 'published' && ids.length < min) {
      problems.push(`${e.file}: published entries need at least ${min} sources (has ${ids.length})`);
    }
    if (e.body && cited.length === 0) problems.push(`${e.file}: body has no citations`);
  }
  return problems;
}
