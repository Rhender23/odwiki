// Update feeds (JSON Feed 1.1 and Atom) listing the 50 most recently updated entries.
import { escapeHtml as esc } from '../lib/markdown.js';

export default function feed(ctx) {
  const s = ctx.site;
  const items = [...ctx.entries].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 50);

  ctx.write('/feed.json', JSON.stringify({
    version: 'https://jsonfeed.org/version/1.1',
    title: `${s.name} updates`,
    home_page_url: s.url,
    feed_url: `${s.url}/feed.json`,
    description: s.description,
    language: s.language,
    items: items.map((e) => ({
      id: e.id,
      url: `${s.url}${e.url}`,
      title: e.title,
      summary: e.summary,
      content_text: e.summary,
      date_published: `${e.created}T00:00:00Z`,
      date_modified: `${e.updated}T00:00:00Z`,
      tags: [e.type, ...e.tags],
      _odwiki: { markdown_url: `${s.url}${e.mdUrl}`, json_url: `${s.url}/data/entries/${e.type}/${e.slug}.json` }
    }))
  }, null, 2));

  const updated = items[0]?.updated || ctx.buildDate;
  const entries = items.map((e) => `  <entry>
    <id>${s.url}${e.url}</id>
    <title>${esc(e.title)}</title>
    <link href="${s.url}${e.url}"/>
    <updated>${e.updated}T00:00:00Z</updated>
    <summary>${esc(e.summary)}</summary>
    <category term="${e.type}"/>
  </entry>`).join('\n');
  ctx.write('/feed.xml', `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${esc(s.name)} updates</title>
  <id>${s.url}/</id>
  <link href="${s.url}/"/>
  <link rel="self" href="${s.url}/feed.xml"/>
  <updated>${updated}T00:00:00Z</updated>
  <author><name>${esc(s.publisher.name)}</name></author>
  <rights>${esc(s.license.name)}</rights>
${entries}
</feed>
`);
}
