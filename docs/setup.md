# Setup and launch checklist

## 1. Cloudflare Pages

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
2. Choose the `Rhender23/odwiki` repository, branch `main`.
3. Build settings:
   - Framework preset: None
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22`
4. Save and deploy.
5. Custom domains > add `odwiki.org` (and `www.odwiki.org`).

## 2. Domains

- Redirect `odwiki.com` and `www.odwiki.com` to `https://odwiki.org` with a 301 redirect rule (Rules > Redirect Rules), keeping the path.
- Turn on auto-renew, registrar lock, and DNSSEC for both domains.
- SSL/TLS: Full (strict). Always Use HTTPS: on. Minimum TLS 1.2.

## 3. Let AI crawlers in

Cloudflare may block AI crawlers by default. In AI Crawl Control (or Security > Bots), set the welcomed crawlers in `config/bots.json` to **Allow** for odwiki.org. Disable any "Block AI bots" setting. Keep Bot Fight Mode off for verified bots.

## 4. Email

Email > Email Routing: create `editors@odwiki.org` forwarding to the owner's inbox.

## 5. Search engines

- Google Search Console: add the `odwiki.org` domain property (verifies through Cloudflare DNS) and submit `https://odwiki.org/sitemap.xml`.
- Bing Webmaster Tools: import from Google Search Console and submit the sitemap. Bing's index feeds several AI assistants.

## 6. Analytics

Cloudflare Web Analytics (cookie-free). Do not add any third-party tracking script; the security policy blocks it.

## 7. Account security

- Two-factor authentication with an authenticator app on GitHub and Cloudflare.
- GitHub: protect `main` (require the CI check to pass).
- Store recovery codes offline.

## 8. Legal (owner tasks)

- Have the Terms, Privacy, and Opt-out pages reviewed by an attorney.
- Register a DMCA designated agent with the U.S. Copyright Office before opening user contributions.
- Consider an LLC before revenue.
