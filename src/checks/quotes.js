// Copyright guard: the OD Wiki summarizes in its own words. Any quotation or
// blockquote longer than the configured limit fails the build.
export default function quotes(ctx) {
  const problems = [];
  const max = ctx.site.maxQuoteWords;
  const docs = [...ctx.entries.map((e) => ({ file: e.file, body: e.body })), ...(ctx.pages || []).map((p) => ({ file: `pages/${p.slug}.md`, body: p.body }))];
  for (const { file, body } of docs) {
    const quoted = [...body.matchAll(/["“]([^"”\n]{1,2000})["”]/g)].map((m) => m[1]);
    const block = body.split('\n').filter((l) => l.startsWith('>')).join(' ');
    for (const q of [...quoted, block].filter(Boolean)) {
      const words = q.trim().split(/\s+/).length;
      if (words > max) problems.push(`${file}: quotation of ${words} words exceeds ${max}; summarize instead`);
    }
  }
  return problems;
}
