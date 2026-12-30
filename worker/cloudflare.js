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
  const requests = (filter, dims, limit, more = '') =>
    `httpRequestsAdaptiveGroups(filter: { ${seen}, requestSource: "eyeball"${filter} }, limit: ${limit}, orderBy: [count_DESC]) { count ${more} dimensions { ${dims} } }`;
  const readers = (alias, dim, limit) =>
    `${alias}: rumPageloadEventsAdaptiveGroups(filter: { ${seen}, requestHost: $host, bot: 0 }, limit: ${limit}, orderBy: [count_DESC]) { count sum { visits } dimensions { ${dim} } }`;

  const [people, traffic, errors, agents] = await Promise.all([
    group('account', [readers('daily', 'date', 40), readers('countries', 'countryName', 15), readers('devices', 'deviceType', 10), readers('browsers', 'userAgentBrowser', 10)].join('\n'), (a) => ({
      views: a.daily.reduce((t, r) => t + r.count, 0),
      visits: a.daily.reduce((t, r) => t + r.sum.visits, 0),
      countries: sumBy(a.countries, (r) => r.dimensions.countryName),
      devices: sumBy(a.devices, (r) => r.dimensions.deviceType),
      browsers: sumBy(a.browsers, (r) => r.dimensions.userAgentBrowser)
    })),
    group('zone', requests('', 'edgeResponseStatus', 100, 'sum { edgeResponseBytes }'), (z) => {
      const rows = z.httpRequestsAdaptiveGroups;
      return {
        total: rows.reduce((t, r) => t + r.count, 0),
        bytes: rows.reduce((t, r) => t + r.sum.edgeResponseBytes, 0),
        statuses: sumBy(rows, (r) => String(r.dimensions.edgeResponseStatus))
      };
    }),
    group('zone', requests(', edgeResponseStatus_geq: 400, edgeResponseStatus_lt: 600', 'clientRequestPath edgeResponseStatus', 40), (z) => ({
      paths: z.httpRequestsAdaptiveGroups.map((r) => ({ name: r.dimensions.clientRequestPath, status: r.dimensions.edgeResponseStatus, n: r.count }))
    })),
    group('zone', requests('', 'userAgent', 2000), (z) => ({
      named: sumBy(z.httpRequestsAdaptiveGroups, (r) => bots.welcome.find((b) => r.dimensions.userAgent.toLowerCase().includes(b.toLowerCase())))
    }))
  ]);
  return { days: range, people, traffic, errors, agents };
}
