// Markdown rendering with two OD Wiki extensions:
//   [[person:kurt-lewin]] or [[person:kurt-lewin|Lewin]]  -> link to an entry
//   [@source-id]                                         -> numbered citation
//   [citation needed]                                    -> visible flag on an unsourced statement
// Raw HTML in content is disabled for security.
import MarkdownIt from 'markdown-it';
import { titleFromId } from './planned.js';
import { lookup } from './stubs.js';

const md = new MarkdownIt({ html: false, linkify: true, typographer: true });

// Open external links safely.
const defaultLinkOpen = md.renderer.rules.link_open || ((t, i, o, e, s) => s.renderToken(t, i, o));
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = tokens[idx].attrGet('href') || '';
  if (/^https?:\/\//.test(href)) tokens[idx].attrSet('rel', 'noopener noreferrer');
  return defaultLinkOpen(tokens, idx, options, env, self);
};

const ENTRY_LINK = /\[\[([a-z]+:[a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;
const CITE = /\[@([a-z0-9-]+)\]/g;
export const CITATION_NEEDED = /\[citation needed\]/g;

export function citationNeededCount(body) {
  return [...body.matchAll(CITATION_NEEDED)].length;
}

// Returns citation order (source ids in order of first use).
export function citationOrder(body) {
  const order = [];
  for (const m of body.matchAll(CITE)) if (!order.includes(m[1])) order.push(m[1]);
  return order;
}

export function entryLinks(body) {
  return [...body.matchAll(ENTRY_LINK)].map((m) => m[1]);
}

function preprocess(body, ctx, mode) {
  const order = citationOrder(body);
  let out = body.replace(ENTRY_LINK, (_, id, label) => {
    const target = lookup(ctx, id);
    const text = label || (target ? target.title : titleFromId(id));
    // Machine-readable copies link only to published entries, never to placeholders.
    if (!target || (target.stub && mode === 'md')) return text;
    return mode === 'md' ? `[${text}](${ctx.site.url}${target.url})` : `[${text}](${target.url})`;
  });
  out = out.replace(CITE, (_, id) => {
    const n = order.indexOf(id) + 1;
    return mode === 'md' ? `[${n}]` : `@@CITE${n}@@`;
  });
  out = out.replace(CITATION_NEEDED, mode === 'md' ? '[citation needed]' : '@@CN@@');
  return { text: out, order };
}

export function renderHtml(body, ctx) {
  const { text, order } = preprocess(body, ctx, 'html');
  let html = md.render(text);
  html = html.replace(/@@CITE(\d+)@@/g, (_, n) =>
    `<sup class="cite"><a href="#source-${n}" id="cite-ref-${n}" aria-label="Source ${n}">${n}</a></sup>`);
  html = html.replace(/@@CN@@/g, '<sup class="cn"><a href="#gaps-title">citation needed</a></sup>');
  return { html, order };
}

export function renderPlain(body, ctx) {
  return preprocess(body, ctx, 'md');
}

export function renderInline(text) {
  return md.renderInline(text);
}

export function escapeHtml(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
