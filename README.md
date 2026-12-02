# The OD Wiki

The open reference for Organization Development, built for people and machines. Published at [odwiki.org](https://odwiki.org) by OWL (OD Wiki Lab).

## Commands

```bash
npm install          # install dependencies
npm run check        # validate content (schemas, sources, links, quotes, suppressions)
npm run build        # build the site into dist/ (runs content checks first)
npm run check:dist   # check the built site (links, accessibility)
npm run preview      # serve dist/ at http://localhost:4321
```

## Where things live

- `content/` entries, one Markdown file each, grouped by type
- `pages/` about, policy, and legal pages
- `config/` site settings, build pipeline, crawler policy, suppressions, redirects
- `src/` the generator: schemas, loader, checks, renderers, generators
- `static/` styles, scripts, logo
- `docs/` architecture, style guide, setup, content plan

Start with [docs/architecture.md](docs/architecture.md). Automated sessions must follow [CLAUDE.md](CLAUDE.md).
