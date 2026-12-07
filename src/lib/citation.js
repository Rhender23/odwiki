// Formats a source record for people (APA-like) and for machines (schema.org).
// Change citation style here only.

export function formatCitation(s) {
  const names = s.authors.length ? s.authors : s.editors;
  let authors = names.length > 3 ? `${names[0]} et al.` : names.join(', ');
  if (!s.authors.length) authors += names.length > 1 ? ' (Eds.)' : ' (Ed.)';
  const parts = [`${authors} (${s.year}).`];
  if (s.type === 'book') {
    parts.push(`*${s.title}*.`);
    if (s.publisher) parts.push(`${s.publisher}.`);
  } else {
    parts.push(`${s.title}.`);
    if (s.container) {
      let c = `*${s.container}*`;
      if (s.volume) c += `, ${s.volume}`;
      if (s.issue) c += `(${s.issue})`;
      if (s.pages) c += `, ${s.pages}`;
      parts.push(`${c}.`);
    }
    if (s.publisher && s.type !== 'article') parts.push(`${s.publisher}.`);
  }
  return parts.join(' ');
}

export function sourceLink(s) {
  if (s.doi) return `https://doi.org/${s.doi}`;
  return s.url || null;
}

export function sourceJsonLd(s) {
  const type = { book: 'Book', article: 'ScholarlyArticle', chapter: 'Chapter', report: 'Report', dataset: 'Dataset' }[s.type] || 'CreativeWork';
  const obj = {
    '@type': type,
    name: s.title,
    author: s.authors.map((a) => ({ '@type': 'Person', name: a })),
    ...(s.authors.length ? {} : { editor: s.editors.map((a) => ({ '@type': 'Person', name: a })) }),
    datePublished: String(s.year)
  };
  if (s.container) obj.isPartOf = { '@type': 'CreativeWork', name: s.container };
  if (s.publisher) obj.publisher = { '@type': 'Organization', name: s.publisher };
  const link = sourceLink(s);
  if (link) obj.url = link;
  if (s.doi) obj.identifier = { '@type': 'PropertyValue', propertyID: 'DOI', value: s.doi };
  return obj;
}
