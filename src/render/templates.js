// Per-type templates. Each type defines only its infobox; the shared entry
// template handles everything else. To change one type's page, edit its block.
import { escapeHtml as esc } from '../lib/markdown.js';
import { linkList } from './components.js';

const years = (a, b) => (a ? `${a}${b ? `–${b}` : ''}` : '');
const list = (items) => (items.length ? `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');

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
  })
};
