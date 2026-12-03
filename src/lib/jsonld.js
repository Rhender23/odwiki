// schema.org structured data. Machines read this to understand who and what
// each page is about. Change mappings here without touching templates.
import { sourceJsonLd } from './citation.js';

export function websiteLd(ctx) {
  const s = ctx.site;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${s.url}/#website`,
    name: s.name,
    url: s.url,
    description: s.description,
    inLanguage: s.language,
    publisher: { '@type': 'Organization', name: s.publisher.name, url: s.publisher.url },
    license: s.license.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${s.url}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

function ref(ctx, id) {
  const e = ctx.byId.get(id);
  if (!e) return null;
  return { '@type': e.typeDef.jsonLd, '@id': `${ctx.site.url}${e.url}#thing`, name: e.title, url: `${ctx.site.url}${e.url}` };
}

export function entryLd(ctx, e) {
  const s = ctx.site;
  const thingId = `${s.url}${e.url}#thing`;
  const thing = {
    '@type': e.typeDef.jsonLd,
    '@id': thingId,
    name: e.title,
    description: e.summary,
    url: `${s.url}${e.url}`,
    identifier: e.id
  };
  if (e.aliases.length) thing.alternateName = e.aliases;
  if (e.same_as.length) thing.sameAs = e.same_as;

  const refs = (ids) => (ids || []).map((id) => ref(ctx, id)).filter(Boolean);
  if (e.type === 'person') {
    if (e.born) thing.birthDate = String(e.born);
    if (e.died) thing.deathDate = String(e.died);
    if (e.roles.length) thing.jobTitle = e.roles;
    const aff = refs(e.affiliations);
    if (aff.length) thing.affiliation = aff;
    const knows = refs([...e.influenced_by, ...e.influenced, ...e.studied_with]);
    if (knows.length) thing.knows = knows;
  } else if (e.type === 'organization') {
    if (e.founded) thing.foundingDate = String(e.founded);
    if (e.dissolved) thing.dissolutionDate = String(e.dissolved);
    if (e.location) thing.location = e.location;
    const f = refs(e.founders);
    if (f.length) thing.founder = f;
    if (e.website) thing.sameAs = [...(thing.sameAs || []), e.website];
  } else if (e.type === 'study') {
    const r = refs(e.researchers);
    thing.member = r.length ? r : e.researcher_names.map((n) => ({ '@type': 'Person', name: n }));
    if (e.years) thing.temporalCoverage = e.years.replace('–', '/');
    if (e.setting) thing.location = e.setting;
  } else if (e.type === 'work') {
    thing['@type'] = e.work_kind === 'book' ? 'Book' : 'ScholarlyArticle';
    const a = refs(e.authors);
    thing.author = a.length ? a : e.author_names.map((n) => ({ '@type': 'Person', name: n }));
    thing.datePublished = String(e.published);
    if (e.publisher_name) thing.publisher = { '@type': 'Organization', name: e.publisher_name };
  } else if (e.type === 'listing') {
    if (e.listing_kind === 'conference') thing['@type'] = 'EventSeries';
    if (e.listing_kind === 'practitioner') thing['@type'] = 'Person';
    thing.url = e.website;
    if (e.location) thing.location = e.location;
    const h = refs(e.hosts);
    if (h.length) thing.organizer = h;
    else if (e.host_name) thing.organizer = { '@type': 'Organization', name: e.host_name };
  } else if (e.type === 'program') {
    thing.provider = { '@type': 'EducationalOrganization', name: e.institution_name };
    thing.educationalCredentialAwarded = e.credential;
    if (e.format !== 'unknown') thing.educationalProgramMode = e.format;
    if (e.website) thing.sameAs = [...(thing.sameAs || []), e.website];
  } else {
    thing.inDefinedTermSet = { '@type': 'DefinedTermSet', name: `${s.name} ${e.typeDef.labelPlural}`, url: `${s.url}/${e.typeDef.folder}/` };
    const o = refs(e.originators);
    if (o.length) thing.creator = o;
    if (e.introduced) thing.dateCreated = String(e.introduced);
  }

  const page = {
    '@type': 'WebPage',
    '@id': `${s.url}${e.url}`,
    url: `${s.url}${e.url}`,
    name: e.title,
    description: e.summary,
    inLanguage: s.language,
    isPartOf: { '@id': `${s.url}/#website` },
    about: { '@id': thingId },
    dateCreated: e.created,
    dateModified: e.updated,
    lastReviewed: e.review.last_reviewed,
    license: s.license.url,
    publisher: { '@type': 'Organization', name: s.publisher.name },
    citation: e.sources.map(sourceJsonLd),
    encoding: { '@type': 'MediaObject', encodingFormat: 'text/markdown', contentUrl: `${s.url}${e.mdUrl}` },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: s.name, item: `${s.url}/` },
        { '@type': 'ListItem', position: 2, name: e.typeDef.labelPlural, item: `${s.url}/${e.typeDef.folder}/` },
        { '@type': 'ListItem', position: 3, name: e.title, item: `${s.url}${e.url}` }
      ]
    }
  };

  return { '@context': 'https://schema.org', '@graph': [page, thing] };
}
