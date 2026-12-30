// Routes for the two addresses that are not static files:
//   /flow        receives anonymous page-view counts from static/assets/flow.js
//   /dashboard   reports for the owner
// Everything else is served straight from dist/ without running this code.
import { page } from './page.js';
import { cloudflareStats } from './cloudflare.js';
import clientScript from './client.js.txt';
import clientStyle from './client.css.txt';
export { Traffic } from './traffic.js';

const COOKIE = '__Host-odwiki-dashboard';
const SESSION_DAYS = 30;
const MIN_PASSWORD = 12;
const BOTS = /bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|scrap|python|curl|wget|axios|node-fetch|go-http|java\/|phantom|facebookexternalhit/i;

// _headers does not apply to responses made here, so they carry their own.
const SECURITY = {
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'same-origin',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store, no-transform'
};

const reply = (body, status = 200, headers = {}) => new Response(body, { status, headers: { ...SECURITY, ...headers } });
const html = (body, status, headers) => reply(body, status, { 'Content-Type': 'text/html; charset=utf-8', ...headers });
const json = (data, status) => reply(JSON.stringify(data), status, { 'Content-Type': 'application/json; charset=utf-8' });
const seeOther = (cookie) => reply(null, 303, { Location: '/dashboard', ...(cookie ? { 'Set-Cookie': cookie } : {}) });
const setCookie = (value, maxAge) => `${COOKIE}=${value}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${maxAge}`;

function sessionToken(request) {
  const m = (request.headers.get('Cookie') || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  return m ? m[1] : '';
}

const sameOrigin = (request, url) => request.headers.get('Origin') === url.origin;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const traffic = env.TRAFFIC.get(env.TRAFFIC.idFromName('site'));
    if (url.pathname === '/flow') return collect(request, url, env, traffic);
    return dashboard(request, url, env, traffic);
  }
};

async function dashboard(request, url, env, traffic) {
  const password = env.OWNER_KEY || '';
  if (password.length < MIN_PASSWORD) return reply('Not found', 404);

  if (request.method === 'POST') {
    if (!sameOrigin(request, url)) return reply('Forbidden', 403);
    if (url.pathname === '/dashboard/logout') return seeOther(setCookie('', 0));
    if (url.pathname !== '/dashboard') return reply('Not found', 404);
    const form = await request.formData().catch(() => null);
    const attempt = String(form?.get('password') || '').slice(0, 500);
    const result = await traffic.login(attempt, password, request.headers.get('CF-Connecting-IP') || 'local', SESSION_DAYS);
    if (result.token) return seeOther(setCookie(result.token, SESSION_DAYS * 86400));
    return result.locked ? html(page('login', 'Too many wrong passwords. Try again in 15 minutes.'), 429)
      : html(page('login', 'That password is not right.'), 401);
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') return reply('Method not allowed', 405);
  const signedIn = await traffic.checkSession(sessionToken(request), password);
  if (url.pathname === '/dashboard' || url.pathname === '/dashboard/') return html(page(signedIn ? 'dashboard' : 'login'), 200);
  if (url.pathname === '/dashboard/client.css') return reply(clientStyle, 200, { 'Content-Type': 'text/css; charset=utf-8' });
  if (!signedIn) return json({ error: 'Signed out' }, 401);
  if (url.pathname === '/dashboard/client.js') return reply(clientScript, 200, { 'Content-Type': 'text/javascript; charset=utf-8' });

  const days = [7, 30, 90, 365].includes(Number(url.searchParams.get('days'))) ? Number(url.searchParams.get('days')) : 30;
  if (url.pathname === '/dashboard/data') return json(await traffic.stats(days));
  if (url.pathname === '/dashboard/page') return json(await traffic.pageFlow(days, url.searchParams.get('path') || '/'));
  if (url.pathname === '/dashboard/cloudflare') return json(await cloudflareStats(env, days));
  return reply('Not found', 404);
}

const isPath = (p) => typeof p === 'string' && p.length <= 200 && /^\/[^?#\s]*$/.test(p);
const isHost = (h) => typeof h === 'string' && h.length <= 100 && /^[a-z0-9.-]+$/.test(h);
const whole = (n, max) => Math.min(max, Math.max(0, Math.round(Number(n) || 0)));

// Nothing about the visitor is stored: no address, browser, or identifier.
async function collect(request, url, env, traffic) {
  const done = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  if (request.method !== 'POST' || !sameOrigin(request, url)) return reply('Not found', 404);
  if (BOTS.test(request.headers.get('User-Agent') || 'bot')) return done();
  const text = await request.text();
  if (text.length > 1000) return done();
  let e;
  try { e = JSON.parse(text); } catch { return done(); }
  if (!e || !/^[0-9a-f]{16}$/.test(e.id)) return done();
  // The owner's own visits are left out while signed in.
  const token = sessionToken(request);
  if (token && await traffic.checkSession(token, env.OWNER_KEY || '')) return done();

  if (e.type === 'end') {
    await traffic.end(e.id, whole(e.secs, 3600), whole(e.depth, 100), isHost(e.out) ? e.out : null);
    return done();
  }
  if (e.type !== 'view' || !isPath(e.path)) return done();
  // Only real pages, or real misses, are counted.
  const found = await env.ASSETS.fetch(new Request(new URL(e.path, url.origin), { method: 'HEAD' }));
  if (found.status !== 200 && found.status !== 404) return done();
  const from = isPath(e.from) ? e.from : null;
  const kind = e.back === true ? 'back' : from ? 'click' : 'visit';
  await traffic.view({
    id: e.id, path: e.path, kind,
    from: kind === 'click' ? from : null,
    source: kind === 'visit' && isHost(e.source) ? e.source.replace(/^www\./, '') : null,
    missing: found.status === 404 ? 1 : 0
  });
  return done();
}
