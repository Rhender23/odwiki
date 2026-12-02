// Opt-out and takedown enforcement. A suppressed ID must not exist as content
// and must not be linked from anywhere.
export default function suppressions(ctx) {
  const problems = [];
  for (const e of ctx.allEntries) {
    if (ctx.suppressions.includes(e.id)) {
      problems.push(`${e.file}: "${e.id}" is on the suppression list; delete this file`);
    }
  }
  return problems;
}
