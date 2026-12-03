// Per-type templates. Each type defines only its infobox; the shared entry
// template handles everything else. To change one type's page, edit its block.
import { escapeHtml as esc } from '../lib/markdown.js';
import { linkList } from './components.js';
import { lookup } from '../lib/stubs.js';

const years = (a, b) => (a ? `${a}${b ? `–${b}` : ''}` : '');
const list = (items) => (items.length ? `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');

// Every named person, linked when their entry is published (matched by relation ID or title).
const people = (ctx, ids, names) => {
  const linked = ids.map((id) => lookup(ctx, id)).filter(Boolean);
  const items = names.map((n) => {
    const e = linked.find((x) => x.title === n || (x.aliases || []).includes(n) || n.includes(x.title.split(' ').pop()));
    return e ? `<li><a href="${e.url}">${esc(n)}</a></li>` : `<li>${esc(n)}</li>`;
  });
  return items.length ? `<ul>${items.join('')}</ul>` : '';
};

export const infoboxes = {
  person: (ctx, e) => ({
    title: 'At a glance',
    rows: [
      { label: 'Lived', html: e.born ? esc(e.died ? years(e.born, e.died) : `Born ${e.born}`) : '' },
      { label: 'Roles', html: list(e.roles) },
      { label: 'Affiliations', html: linkList(ctx, e.affiliations) },
      { label: 'Known for', html: linkList(ctx, e.known_for) },
      { label: 'Influenced by', html: linkList(ctx, ctx.graph.outgoing(e.id, 'influenced_by')) },
      { label: 'Influenced', html: linkList(ctx, ctx.graph.outgoing(e.id, 'influenced')) },
      { label: 'Studied or worked with', html: linkList(ctx, ctx.graph.outgoing(e.id, 'studied_with')) }
    ]
  }),
  concept: (ctx, e) => ({
    title: 'At a glance',
    rows: [
      { label: 'Originated by', html: linkList(ctx, e.originators) },
      { label: 'Introduced', html: e.introduced ? esc(String(e.introduced)) : '' }
    ]
  }),
  model: (ctx, e) => ({
    title: 'At a glance',
    rows: [
      { label: 'Originated by', html: linkList(ctx, e.originators) },
      { label: 'Introduced', html: e.introduced ? esc(String(e.introduced)) : '' },
      { label: 'Model family', html: e.family ? esc(e.family.replace(/-/g, ' ')) : '' }
    ]
  }),
  method: (ctx, e) => ({
    title: 'At a glance',
    rows: [
      { label: 'Originated by', html: linkList(ctx, e.originators) },
      { label: 'Introduced', html: e.introduced ? esc(String(e.introduced)) : '' },
      { label: 'Level of system', html: list(e.level.map((l) => l.replace(/-/g, ' '))) }
    ]
  }),
  organization: (ctx, e) => ({
    title: 'At a glance',
    rows: [
      { label: 'Founded', html: e.founded ? esc(String(e.founded)) : '' },
      { label: 'Location', html: e.location ? esc(e.location) : '' },
      { label: 'Founders', html: linkList(ctx, e.founders) },
      { label: 'Status', html: e.org_status !== 'unknown' ? esc(e.org_status) : '' },
      { label: 'Website', html: e.website ? `<a href="${esc(e.website)}" rel="noopener noreferrer">${esc(e.website.replace(/^https?:\/\//, ''))}</a>` : '' }
    ]
  }),
  listing: (ctx, e) => ({
    title: 'Listing details',
    rows: [
      { label: 'Kind', html: esc(e.listing_kind) },
      { label: 'Hosted by', html: linkList(ctx, e.hosts) || (e.host_name ? esc(e.host_name) : '') },
      { label: 'Location', html: e.location ? esc(e.location) : '' },
      { label: 'Status', html: e.listing_status !== 'unknown' ? esc(e.listing_status) : 'Not confirmed' },
      { label: 'Website', html: `<a href="${esc(e.website)}" rel="noopener noreferrer">${esc(e.website.replace(/^https?:\/\//, ''))}</a>` },
      { label: 'Last checked', html: `<time datetime="${e.last_checked}">${esc(e.last_checked)}</time>` }
    ]
  }),
  study: (ctx, e) => ({
    title: 'At a glance',
    rows: [
      { label: 'Years', html: e.years ? esc(e.years) : '' },
      { label: 'Setting', html: e.setting ? esc(e.setting) : '' },
      { label: 'Researchers', html: e.researcher_names.length ? people(ctx, e.researchers, e.researcher_names) : linkList(ctx, e.researchers) }
    ]
  }),
  work: (ctx, e) => ({
    title: 'At a glance',
    rows: [
      { label: 'Type', html: esc(e.work_kind) },
      { label: 'Published', html: esc(String(e.published)) },
      { label: 'Authors', html: people(ctx, e.authors, e.author_names) },
      { label: 'Publisher', html: e.publisher_name ? esc(e.publisher_name) : '' }
    ]
  }),
  program: (ctx, e) => ({
    title: 'At a glance',
    rows: [
      { label: 'Institution', html: e.institution && ctx.byId.has(e.institution) ? linkList(ctx, [e.institution]) : esc(e.institution_name) },
      { label: 'Credential', html: esc(e.credential) },
      { label: 'Format', html: e.format !== 'unknown' ? esc(e.format) : '' },
      { label: 'Founded', html: e.founded ? esc(String(e.founded)) : '' },
      { label: 'Status', html: e.program_status !== 'unknown' ? esc(e.program_status.replace(/-/g, ' ')) : '' },
      { label: 'Website', html: e.website ? `<a href="${esc(e.website)}" rel="noopener noreferrer">${esc(e.website.replace(/^https?:\/\//, ''))}</a>` : '' }
    ]
  })
};
