# Build and deploy handoff

## What this is

The OD Wiki (odwiki.org), published by OWL (OD Wiki Lab). A static site: no server, no database. The source of truth is the GitHub repository `Rhender23/odwiki`, branch `main`. Node 22 or newer is required.

## Build (locally or in CI)

1. `npm ci` installs dependencies (zod, markdown-it, gray-matter, js-yaml, Pagefind).
2. `npm run check` runs the content checks: references, citations, summaries, quotes, gaps, style, analytics, gap wording, workflow gate, suppressions. Any problem fails the run.
3. `npm run build` runs `node src/build.js`, which writes the whole site to `dist/` (HTML pages, machine-readable `.md` twins, sitemap, `_headers`, `_redirects`), then builds the Pagefind search index into `dist/pagefind`.
4. `npm run check:dist` checks the built site for broken internal links and accessibility.

Reports, not blocking: `npm run links` writes `docs/link-report.md`; `npm run audit` writes `docs/quality-report.md`. Run both and commit the results with content changes.

`dist/` is gitignored and rebuilt on every deploy.

## Deploy

1. Commit and `git push origin main`.
2. GitHub Actions (`.github/workflows/ci.yml`) runs `npm audit`, `npm run check`, `npm run build`, and `npm run check:dist` on every push and pull request. It verifies only; it does not deploy.
3. Cloudflare builds from the repository and serves `dist/` at `odwiki.org`. DNS and cookie-free Cloudflare Web Analytics (approved December 3, 2026) are on the same Cloudflare account.

## Content workflow before any push

New or reworked entries follow `docs/workflow.md`: plan, scope, research, write, review, publish. Only entries that pass an independent review become published, and `npm run check` enforces that. See `CLAUDE.md` for the rules that apply to every automated run.

## Things a new owner should know

- Accounts: GitHub and Cloudflare logins belong to the owner. `docs/setup.md` requires an authenticator-app second factor on both.
- `config/contributions.json` and `migrations/` are uncommitted drafts for the paused contributor system. Do not commit them without a decision.
- The Cloudflare free plan allows 20,000 static files per version; the site is far below that.
- The security headers live in `src/generators/security-headers.js`. Do not loosen them or add third-party scripts. The one approved exception is Cloudflare Web Analytics, controlled by `analytics` in `config/site.json`.

## Known inconsistency (left as is, by the owner's decision on December 15, 2026)

`docs/setup.md` describes Cloudflare Pages connected to Git, with build command `npm run build` and output directory `dist`. `wrangler.toml` configures Cloudflare Workers static assets. Which one is live is visible only in the Cloudflare dashboard. The next person with dashboard access should check it and make `docs/setup.md` match.
