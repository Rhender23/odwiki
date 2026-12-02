// Summaries are the first thing people and machines read. Keep them short,
// self-contained, and free of links or citation markers.
export default function summaries(ctx) {
  const problems = [];
  const max = ctx.site.summaryMaxWords;
  for (const e of ctx.entries) {
    const words = e.summary.trim().split(/\s+/).length;
    if (words > max) problems.push(`${e.file}: summary is ${words} words (max ${max})`);
    if (/\[\[|\[@|\]\(/.test(e.summary)) problems.push(`${e.file}: summary must not contain links or citations`);
  }
  return problems;
}
