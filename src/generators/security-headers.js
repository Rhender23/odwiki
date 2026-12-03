// Cloudflare Pages _headers file: strict security headers on every response,
// correct content types for machine files, and sensible caching.
// The site loads nothing else from third parties, so the policy can be strict.
// The one exception is cookie-free Cloudflare Web Analytics, which the owner
// approved; it is allowed only when config/site.json analytics.enabled is true.
export default function securityHeaders(ctx) {
  const a = ctx.site.analytics?.enabled ? ' https://static.cloudflareinsights.com' : '';
  const c = ctx.site.analytics?.enabled ? ' https://cloudflareinsights.com' : '';
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'wasm-unsafe-eval'${a}`,
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self'${c}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests'
  ].join('; ');

  ctx.write('/_headers', `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-site

/*.md
  Content-Type: text/markdown; charset=utf-8
  Access-Control-Allow-Origin: *
  X-Robots-Tag: noindex

/llms.txt
  Content-Type: text/plain; charset=utf-8
  Access-Control-Allow-Origin: *

/llms-full.txt
  Content-Type: text/plain; charset=utf-8
  Access-Control-Allow-Origin: *

/data/*
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cross-Origin-Resource-Policy: cross-origin

/feed.json
  Content-Type: application/feed+json; charset=utf-8
  Access-Control-Allow-Origin: *

/assets/*
  Cache-Control: public, max-age=86400
`);
}
