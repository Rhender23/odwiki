// Careful writing: stock phrases that signal filler fail the build.
// The phrase list lives in src/lib/quality.js.
import { bannedPhrases } from '../lib/quality.js';

export default function style(ctx) {
  const problems = [];
  for (const e of ctx.entries) {
    for (const p of bannedPhrases(e)) problems.push(`${e.file}: stock phrase "${p}"; rewrite in plain words`);
  }
  return problems;
}
