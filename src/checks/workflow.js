// The publish gate, as a build check. A published entry written by automation
// must have a complete research file and a passing review by a different model.
// Exempt: entries listed in config/legacy-entries.json (written before the
// workflow, until they pass it), human-reviewed entries, and locked entries.
import { gateProblems } from '../workflow/gate.js';
import { legacyIds } from '../workflow/files.js';

export default function workflow(ctx) {
  const legacy = legacyIds(ctx.root);
  const problems = [];
  for (const e of ctx.entries) {
    if (e.status !== 'published') continue;
    if (legacy.has(e.id)) continue;
    if (e.review.status !== 'automated' || e.moderation.locked) continue;
    for (const p of gateProblems(ctx, e)) problems.push(`${e.file}: ${p}`);
  }
  return problems;
}
