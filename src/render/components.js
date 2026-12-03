// Reusable page parts. Each returns an HTML string. Templates compose these.
import { escapeHtml as esc, renderInline, citationNeededCount } from '../lib/markdown.js';
import { formatCitation, sourceLink } from '../lib/citation.js';
import { lookup } from '../lib/stubs.js';

export function breadcrumb(items) {
  const li = items.map((it, i) => i === items.length - 1
    ? `<li aria-current="page">${esc(it.label)}</li>`
    : `<li><a href="${it.href}">${esc(it.label)}</a></li>`).join('');
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${li}</ol></nav>`;
}

export function entryLink(ctx, id) {
  const e = lookup(ctx, id);
  return e ? `<a href="${e.url}">${esc(e.title)}</a>` : esc(id);
}

export function linkList(ctx, ids) {
  ids = ids.filter((id) => lookup(ctx, id));
  if (!ids.length) return '';
  return `<ul>${ids.map((id) => `<li>${entryLink(ctx, id)}</li>`).join('')}</ul>`;
}

// rows: [{label, html}] ; empty rows are dropped
export function infobox(title, rows) {
  const items = rows.filter((r) => r.html).map((r) => `<div><dt>${esc(r.label)}</dt><dd>${r.html}</dd></div>`).join('');
  if (!items) return '';
  return `<section class="infobox" aria-labelledby="infobox-title"><h2 id="infobox-title">${esc(title)}</h2><dl>${items}</dl></section>`;
}

export function sourcesList(e, order) {
  const ordered = [...order, ...e.sources.map((s) => s.id).filter((id) => !order.includes(id))];
  const items = ordered.map((id, i) => {
    const s = e.sources.find((x) => x.id === id);
    const link = sourceLink(s);
    return `<li id="source-${i + 1}">${renderInline(formatCitation(s))}${link ? ` <a class="source-link" href="${esc(link)}" rel="noopener noreferrer">${esc(link)}</a>` : ''}</li>`;
  }).join('');
  return `<section class="sources" data-pagefind-ignore aria-labelledby="sources-title"><h2 id="sources-title">Sources</h2><ol>${items}</ol></section>`;
}

export function relationsSection(ctx, e) {
  const incoming = ctx.graph.incoming(e.id).filter((x) => !e.related.includes(x.from));
  const groups = [];
  const outgoingRelated = ctx.graph.outgoing(e.id, 'related');
  if (outgoingRelated.length) groups.push({ label: 'See also', ids: outgoingRelated });
  const backIds = [...new Set(incoming.map((x) => x.from))].filter((id) => !outgoingRelated.includes(id));
  if (backIds.length) groups.push({ label: 'Mentioned in', ids: backIds });
  if (!groups.length) return '';
  return `<section class="relations" data-pagefind-ignore aria-labelledby="related-title"><h2 id="related-title">Related entries</h2>${groups.map((g) =>
    `<h3>${esc(g.label)}</h3>${linkList(ctx, g.ids)}`).join('')}</section>`;
}

export function entryMeta(ctx, e) {
  const s = ctx.site;
  const citeText = `${e.title}. (${e.updated.slice(0, 4)}). In ${s.name}. ${s.publisher.name}. Retrieved from ${s.url}${e.url} (entry ${e.id}, updated ${e.updated}).`;
  const reviewed = e.review.status === 'human-reviewed'
    ? `Reviewed by a human editor on ${e.review.last_reviewed}`
    : `Checked by automated review on ${e.review.last_reviewed}`;
  return `<footer class="entry-meta" data-pagefind-ignore>
<dl>
<dt>Entry ID</dt><dd><code>${esc(e.id)}</code></dd>
<dt>Last updated</dt><dd><time datetime="${e.updated}">${e.updated}</time></dd>
<dt>Review</dt><dd>${esc(reviewed)}${e.moderation.locked ? '. Locked by moderators.' : ''}</dd>
</dl>
<div class="cite-box"><p><strong>Cite this entry:</strong> <span id="cite-text">${esc(citeText)}</span></p><button class="copy-btn" type="button" data-copy="cite-text" hidden>Copy citation</button></div>
</footer>`;
}

export function pageTools(ctx, e) {
  const subject = encodeURIComponent(`Correction: ${e.id}`);
  return `<section class="page-tools" aria-labelledby="tools-title"><h2 id="tools-title">This entry</h2><ul>
<li><a href="mailto:${ctx.site.contact.corrections}?subject=${subject}">Report an error</a></li>
${e.gaps?.length || citationNeededCount(e.body) ? `<li><a href="#gaps-title">Help fill a gap</a></li>` : ''}
<li><a href="/opt-out-and-takedown/">Request removal</a></li>
</ul></section>`;
}

// Gaps: what this entry does not yet know. Shown openly so people can help.
export function gapsSection(ctx, e, citationNeeded = 0) {
  if (!e.gaps?.length && !citationNeeded) return '';
  const subject = encodeURIComponent(`Gap: ${e.id}`);
  const items = e.gaps.map((g) => `<li>${esc(g.item)}${g.note ? `<span class="gap-note"> ${esc(g.note)}</span>` : ''}</li>`).join('');
  return `<section class="gaps" data-pagefind-ignore aria-labelledby="gaps-title"><h2 id="gaps-title">Not yet confirmed</h2>
${e.gaps?.length ? `<p>This entry leaves out the following because no published source has been found yet.</p>
<ul>${items}</ul>` : ''}
${citationNeeded ? `<p>${citationNeeded === 1 ? 'One statement on this page is' : `${citationNeeded} statements on this page are`} marked <em>citation needed</em>. They await a published source.</p>` : ''}
<p>If you know a published source, <a href="mailto:${ctx.site.contact.corrections}?subject=${subject}">send it to the editors</a>. See <a href="/corrections/">Corrections</a>.</p></section>`;
}
