// The publish gate. Decides whether an entry has earned publication:
// a complete research file, cross-checked against the entry, and a passing
// review by a different model, dated for this exact content.
// Used by the `workflow` check (build), by `npm run workflow -- publish`, and by lint.
import { STANDARDS, SHORT_SECTIONS, MIN_WORDS, MIN_WORDS_SHORT, MIN_WORDS_NOT_FOUND, MAX_EXCERPT_WORDS, sectionsFor } from './standards.js';
import { researchPath, reviewPath, readFile, researchSchema, reviewSchema, sectionsOf, workflowConfig } from './files.js';
import { entryHash } from './hash.js';
import { analyze } from '../lib/quality.js';
import { citationOrder } from '../lib/markdown.js';

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
// Under the workflow every sentence rests on a ledger claim, so even [citation needed] blocks publication.
const BLOCKING_FLAGS = new Set(['uncited', 'long-sentence', 'unconfirmed-source', 'unverified-source', 'citation-needed']);

export function researchProblems(ctx, e, research) {
  const p = [];
  const std = STANDARDS[e.type];
  if (!std) return [`no research standard for type "${e.type}"`];
  if (!research.exists) return [`no research file (expected research/${e.typeDef.folder}/${e.slug}.md)`];
  if (research.error) return [`research file is invalid: ${research.error}`];
  const r = research.data;
  if (r.id !== e.id) p.push(`research file is for "${r.id}", not "${e.id}"`);
  if (r.status !== 'complete') p.push('research file is not marked complete');
  if (!r.researcher_model) p.push('research file does not name the researcher model');
  if (/\bTODO\b/.test(research.raw)) p.push('research file still contains TODO placeholders');

  // Search record
  if (r.searches.length < std.minSearches) p.push(`search record has ${r.searches.length} searches (needs ${std.minSearches})`);

  // Sources read
  const ids = r.sources_read.map((s) => s.id);
  if (new Set(ids).size !== ids.length) p.push('sources_read repeats a source id');
  if (r.sources_read.length < std.minSources) p.push(`research reads ${r.sources_read.length} sources (needs ${std.minSources})`);
  for (const [tier, n] of Object.entries(std.tiers)) {
    const have = r.sources_read.filter((s) => s.tier === tier).length;
    if (have < n) p.push(`research needs at least ${n} ${tier} source(s), has ${have}`);
  }
  if (std.critical && !r.sources_read.some((s) => s.critical)) p.push('research needs at least one critical source (a source that challenges or qualifies the mainstream account)');

  // Definition tests
  if (std.definition) {
    if (!r.working_definition || words(r.working_definition) < 10) p.push('research needs a working_definition');
    if (!r.definition_tests) p.push('research needs definition_tests');
    else for (const [k, v] of Object.entries(r.definition_tests)) if (v !== 'pass') p.push(`working definition fails test "${k}"`);
  }

  // Sections
  const sections = sectionsOf(research.body);
  for (const name of sectionsFor(e.type, r.living || e.living === true)) {
    const text = sections[name];
    if (text === undefined) { p.push(`research is missing section "${name}"`); continue; }
    const n = words(text);
    if (/^Not found:/i.test(text.trim())) {
      if (n < MIN_WORDS_NOT_FOUND) p.push(`section "${name}" says "Not found" without explaining what was searched`);
    } else if (n < (SHORT_SECTIONS.has(name) ? MIN_WORDS_SHORT : MIN_WORDS)) {
      p.push(`section "${name}" has ${n} words (needs ${SHORT_SECTIONS.has(name) ? MIN_WORDS_SHORT : MIN_WORDS}, or start with "Not found:" and explain)`);
    }
  }

  // Claim ledger
  if (r.claims.length < std.minClaims) p.push(`claim ledger has ${r.claims.length} claims (needs ${std.minClaims})`);
  for (const [i, c] of r.claims.entries()) {
    const src = r.sources_read.find((s) => s.id === c.source);
    if (!src) p.push(`claim ${i + 1} cites "${c.source}", which is not in sources_read`);
    else if (src.read !== c.read) p.push(`claim ${i + 1}: read level "${c.read}" does not match source "${c.source}" (${src.read})`);
    if (words(c.excerpt) > MAX_EXCERPT_WORDS) p.push(`claim ${i + 1}: excerpt is ${words(c.excerpt)} words (max ${MAX_EXCERPT_WORDS})`);
  }

  // Research against the entry
  const entryIds = e.sources.map((s) => s.id);
  const claimSources = new Set(r.claims.map((c) => c.source));
  for (const s of e.sources) {
    const read = r.sources_read.find((x) => x.id === s.id);
    if (!read) p.push(`entry source "${s.id}" is not in the research file's sources_read`);
    else if (s.consulted !== read.read) p.push(`entry source "${s.id}" says consulted: ${s.consulted ?? '(none)'}, research says ${read.read}`);
    if (!claimSources.has(s.id)) p.push(`entry source "${s.id}" supports no claim in the research ledger`);
  }
  for (const id of claimSources) if (!entryIds.includes(id)) p.push(`research claim source "${id}" is not a source of the entry`);
  for (const id of citationOrder(e.body)) if (!claimSources.has(id)) p.push(`entry cites [@${id}] but no ledger claim rests on it`);
  const minEntrySources = e.type === 'listing' || e.type === 'program' ? 2 : 3;
  if (e.sources.length < minEntrySources) p.push(`entry has ${e.sources.length} sources (needs ${minEntrySources})`);
  return p;
}

export function qualityProblems(e) {
  return analyze(e).filter((f) => BLOCKING_FLAGS.has(f.kind)).map((f) => `${f.kind}: ${f.text}`);
}

export function reviewProblems(ctx, e, research, review) {
  const p = [];
  if (!review.exists) return [`no review file (expected reviews/${e.typeDef.folder}/${e.slug}.md)`];
  if (review.error) return [`review file is invalid: ${review.error}`];
  const v = review.data;
  const cfg = workflowConfig(ctx.root);
  if (v.id !== e.id) p.push(`review is for "${v.id}", not "${e.id}"`);
  if (v.verdict !== 'pass') p.push(`review verdict is "${v.verdict}"`);
  for (const [k, val] of Object.entries(v.checks)) if (val !== 'pass') p.push(`review check "${k}" is "${val}"`);
  if (v.claims_failed > 0) p.push(`review found ${v.claims_failed} failed claim(s)`);
  if (!v.reviewer_model) p.push('review does not name the reviewer model');
  if (research.data?.researcher_model && v.reviewer_model === research.data.researcher_model) p.push('reviewer model must differ from the researcher model');
  const need = Math.ceil((research.data?.claims.length || 0) * cfg.reviewCoverage);
  if (v.claims_checked < need) p.push(`review checked ${v.claims_checked} claims (needs at least ${need})`);
  if (v.entry_hash !== entryHash(e)) p.push('entry changed after review (entry_hash differs); review again');
  if (v.research_hash !== research.hash) p.push('research file changed after review (research_hash differs); review again');
  return p;
}

// Everything the gate requires. { review: false } skips the review (lint mode).
export function gateProblems(ctx, e, { review = true } = {}) {
  const research = readFile(researchPath(ctx.root, e), researchSchema);
  const problems = [...researchProblems(ctx, e, research), ...qualityProblems(e)];
  if (review) problems.push(...reviewProblems(ctx, e, research, readFile(reviewPath(ctx.root, e), reviewSchema)));
  return problems;
}
