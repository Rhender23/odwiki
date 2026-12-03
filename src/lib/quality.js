// Quality analysis shared by the `style` check (hard failures) and the
// quality report tool (flags for editors). One place defines what "careful
// writing" means, so the check and the report never disagree.
import { citationOrder, citationNeededCount } from './markdown.js';

// Stock phrases that signal filler or machine-written prose. Using one fails
// the build. Add phrases here; nothing else needs to change.
export const BANNED_PHRASES = [
  'delve', 'tapestry', 'testament to', 'it is important to note', "it's important to note",
  'it is worth noting', 'plays a crucial role', 'plays a pivotal role', 'pivotal role',
  "in today's fast-paced", 'ever-evolving', 'ever-changing landscape', 'navigate the complexities',
  'a rich history', 'rich tapestry', 'seamless', 'seamlessly', 'game-changer', 'game changer',
  'cutting-edge', 'unlock the potential', 'unleash', 'synergy', 'paradigm shift',
  'in conclusion', 'in summary', 'at the end of the day', 'stands as a', 'serves as a beacon',
  'groundbreaking', 'revolutionary', 'visionary', 'genius', 'world-class', 'best-in-class',
  'holistic approach', 'robust framework', 'leverage', 'utilize', 'facilitate'
];

const MAX_SENTENCE_WORDS = 35;
const SUPPORTING = new Set(['full-text', 'abstract', 'excerpt']);

function stripMarkup(text) {
  return text
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1')
    .replace(/\[\[([a-z]+:[a-z0-9-]+)\]\]/g, '$1')
    .replace(/\[@[^\]]+\]/g, '')
    .replace(/\[citation needed\]/g, '');
}

// Blocks separated by blank lines: paragraphs, whole lists, and tables.
// A list or table counts as cited when any part of it cites a source.
function blocks(body) {
  return body.split(/\n\s*\n/).map((b) => b.trim()).filter((b) => b && !b.startsWith('#'));
}

const isTable = (b) => b.startsWith('|');

export function bannedPhrases(e) {
  const text = stripMarkup(`${e.summary}\n${e.body}`).toLowerCase();
  return BANNED_PHRASES.filter((p) => new RegExp(`(^|[^a-z])${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`).test(text));
}

export function analyze(e) {
  const flags = [];
  const cited = citationOrder(e.body);

  const cn = citationNeededCount(e.body);
  if (cn) flags.push({ kind: 'citation-needed', text: `${cn} statement(s) marked [citation needed]` });

  for (const g of e.gaps || []) flags.push({ kind: 'gap', text: g.item });

  // Prose blocks with no citation and no citation-needed marker. A block that
  // ends in a colon introduces a list and is exempt.
  for (const b of blocks(e.body)) {
    if (/\[@[^\]]+\]|\[citation needed\]/.test(b)) continue;
    if (/:\s*$/.test(b)) continue;
    const plain = stripMarkup(b).replace(/^([-*]|\d+\.)\s+/, '').replace(/\s+/g, ' ').trim();
    if (plain.split(/\s+/).length < 6) continue;
    if (/^(See|See also)\b/.test(plain)) continue;
    flags.push({ kind: 'uncited', text: `No citation: "${plain.slice(0, 90)}${plain.length > 90 ? '…' : ''}"` });
  }

  // Sources that support claims but were never opened beyond a catalog record.
  for (const id of cited) {
    const s = e.sources.find((x) => x.id === id);
    if (!s) continue;
    if (!s.consulted) flags.push({ kind: 'unconfirmed-source', text: `[@${id}] supports text, but what was read is not recorded (set consulted)` });
    else if (!SUPPORTING.has(s.consulted)) flags.push({ kind: 'unconfirmed-source', text: `[@${id}] supports text, but only its catalog record was read` });
  }

  for (const s of e.sources) if (!s.verified) flags.push({ kind: 'unverified-source', text: `${s.id} is not marked verified` });

  for (const b of blocks(e.body).filter((x) => !isTable(x))) {
    for (const sentence of stripMarkup(b).split(/(?<=[.?!])\s+(?=[A-Z*])|\n/)) {
      const n = sentence.trim().split(/\s+/).length;
      if (n > MAX_SENTENCE_WORDS) flags.push({ kind: 'long-sentence', text: `${n} words: "${sentence.trim().slice(0, 70)}…"` });
    }
  }

  for (const p of bannedPhrases(e)) flags.push({ kind: 'stock-phrase', text: `uses "${p}"` });
  return flags;
}
