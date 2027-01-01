// Reads the numbers Cloudflare already keeps for the site, through its
// analytics API. Needs the CLOUDFLARE_READ_TOKEN secret (read-only).
// Each group is its own request, so one refusal does not blank the others.
import bots from '../config/bots.json';
import site from '../config/site.json';

const API = 'https://api.cloudflare.com/client/v4';
const host = new URL(site.url).hostname;
const MAX_DAYS = 30; // the longest range Cloudflare answers in one request

async function call(token, path, body) {
  const res = await fetch(API + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000)
  });
  const data = await res.json().catch(() => ({}));
  const problem = data.errors?.[0]?.message;
  if (problem) throw new Error(problem);
  if (!res.ok) throw new Error(`Cloudflare answered ${res.status}`);
  return data;
}

const sumBy = (rows, name, value = (r) => r.count) => {
  const totals = new Map();
  for (const r of rows) {
    const key = name(r);
    if (key) totals.set(key, (totals.get(key) || 0) + value(r));
  }
  return [...totals].map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n);
};

// The welcomed crawler a user agent names, if any. It is only a claim.
const crawler = (agent) => bots.welcome.find((b) => agent.toLowerCase().includes(b.toLowerCase()));

export async function cloudflareStats(env, days) {
  const token = env.CLOUDFLARE_READ_TOKEN;
  if (!token) return { setup: true };
  const range = Math.min(days, MAX_DAYS);
  // Whole UTC days, ending now.
  const until = new Date();
  const since = new Date(Date.UTC(until.getUTCFullYear(), until.getUTCMonth(), until.getUTCDate() - range + 1));

  let zone;
  try {
    zone = (await call(token, `/zones?name=${host}`)).result?.[0];
    if (!zone) throw new Error(`The token cannot see ${host}. It needs the Zone: Read permission.`);
  } catch (e) {
    return { error: e.message };
  }

  const variables = { zone: zone.id, account: zone.account.id, since: since.toISOString(), until: until.toISOString(), host };
  const group = async (scope, fields, shape) => {
    const query = scope === 'zone'
      ? `query ($zone: string!, $since: Time!, $until: Time!) { viewer { zones(filter: { zoneTag: $zone }) { ${fields} } } }`
      : `query ($account: string!, $since: Time!, $until: Time!, $host: string!) { viewer { accounts(filter: { accountTag: $account }) { ${fields} } } }`;
    try {
      const { data } = await call(token, '/graphql', { query, variables });
      return shape((data.viewer.zones || data.viewer.accounts)[0] || {});
    } catch (e) {
      return { error: e.message };
    }
  };

  const seen = 'datetime_geq: $since, datetime_leq: $until';
  const requests = (alias, filter, dims, limit, more = '') =>
    `${alias}: httpRequestsAdaptiveGroups(filter: { ${seen}, requestSource: "eyeball"${filter} }, limit: ${limit}, orderBy: [count_DESC]) { count ${more} dimensions { ${dims} } }`;
  const readers = (alias, dim, limit) =>
    `${alias}: rumPageloadEventsAdaptiveGroups(filter: { ${seen}, requestHost: $host, bot: 0 }, limit: ${limit}, orderBy: [count_DESC]) { count sum { visits } dimensions { ${dim} } }`;
  const total = (rows, value) => rows.reduce((t, r) => t + value(r), 0);
  const byDay = (rows) => rows.sort((a, b) => (a.day < b.day ? -1 : 1));

  const [people, reading, traffic, errors, agents] = await Promise.all([
    group('account', [readers('daily', 'date', 40), readers('countries', 'countryName', 50), readers('devices', 'deviceType', 10), readers('browsers', 'userAgentBrowser', 20)].join('\n'), (a) => ({
      views: total(a.daily, (r) => r.count),
      visits: total(a.daily, (r) => r.sum.visits),
      daily: byDay(a.daily.map((r) => ({ day: r.dimensions.date, views: r.count, visits: r.sum.visits }))),
      countries: sumBy(a.countries, (r) => r.dimensions.countryName),
      devices: sumBy(a.devices, (r) => r.dimensions.deviceType),
      browsers: sumBy(a.browsers, (r) => r.dimensions.userAgentBrowser)
    })),
    group('account', [readers('pages', 'requestPath', 100), readers('sources', 'refererHost', 100)].join('\n'), (a) => ({
      pages: a.pages.map((r) => ({ name: r.dimensions.requestPath, n: r.count, visits: r.sum.visits })),
      sources: sumBy(a.sources.filter((r) => r.sum.visits > 0), (r) => r.dimensions.refererHost || 'Direct or unknown', (r) => r.sum.visits)
    })),
    group('zone', [requests('statuses', '', 'edgeResponseStatus', 100, 'sum { edgeResponseBytes }'), requests('daily', '', 'date', 40)].join('\n'), (z) => ({
      total: total(z.statuses, (r) => r.count),
      bytes: total(z.statuses, (r) => r.sum.edgeResponseBytes),
      statuses: sumBy(z.statuses, (r) => String(r.dimensions.edgeResponseStatus)),
      daily: byDay(z.daily.map((r) => ({ day: r.dimensions.date, n: r.count })))
    })),
    group('zone', requests('errors', ', edgeResponseStatus_geq: 400, edgeResponseStatus_lt: 600', 'clientRequestPath edgeResponseStatus', 300), (z) => ({
      paths: z.errors.map((r) => ({ name: r.dimensions.clientRequestPath, status: r.dimensions.edgeResponseStatus, n: r.count }))
    })),
    group('zone', requests('agents', '', 'userAgent', 2000), (z) => ({
      named: sumBy(z.agents, (r) => crawler(r.dimensions.userAgent)),
      others: sumBy(z.agents, (r) => (crawler(r.dimensions.userAgent) ? null : r.dimensions.userAgent.match(/[\w-]*(?:bot|crawler|spider)[\w-]*/i)?.[0])),
      strings: z.agents.map((r) => r.dimensions.userAgent).filter(crawler).slice(0, 200)
    }))
  ]);

  // What the named crawlers did: by day, by result and by page.
  const strings = agents.strings || [];
  delete agents.strings;
  const by = (r) => crawler(r.dimensions.userAgent);
  const only = `, userAgent_in: ${JSON.stringify(strings)}`;
  const [crawls, crawled] = strings.length ? await Promise.all([
    group('zone', [requests('daily', only, 'date userAgent', 5000), requests('results', only, 'edgeResponseStatus userAgent', 2000)].join('\n'), (z) => ({
      daily: z.daily.map((r) => ({ day: r.dimensions.date, name: by(r), n: r.count })),
      results: z.results.map((r) => ({ status: r.dimensions.edgeResponseStatus, name: by(r), n: r.count }))
    })),
    group('zone', requests('paths', only, 'clientRequestPath userAgent', 5000), (z) => {
      const pages = new Map();
      for (const r of z.paths) {
        const page = pages.get(r.dimensions.clientRequestPath) || { n: 0, names: new Set() };
        page.n += r.count;
        page.names.add(by(r));
        pages.set(r.dimensions.clientRequestPath, page);
      }
      return {
        total: pages.size,
        partial: z.paths.length === 5000,
        pages: [...pages].map(([name, p]) => ({ name, n: p.n, crawlers: p.names.size })).sort((a, b) => b.n - a.n).slice(0, 200)
      };
    })
  ]) : [{ daily: [], results: [] }, { total: 0, pages: [] }];
  return { days: range, since: variables.since.slice(0, 10), until: variables.until.slice(0, 10), people, reading, traffic, errors, agents, crawls, crawled, welcome: bots.welcome };
}
