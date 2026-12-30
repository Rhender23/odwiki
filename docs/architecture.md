# Architecture

The OD Wiki is a static site built by a small, modular Node.js generator. Its pages need no server or database. Cloudflare runs `npm run build` and serves `dist/`. One small Worker (`worker/`) stores anonymous reading counts; see `docs/reading-counts.md`.

## Design rule

**Every module can be changed without changing the others.** Modules talk through one shared context object (`ctx`), never through each other's files. If a change needs edits across many modules, that is a signal to refactor.

## Flow

```
content/*.md ──> lib/load.js ──> ctx ──> checks/* ──> generators/* ──> dist/
config/*.json ──┘          lib/graph.js ─┘
pages/*.md ─────┘
```

## Modules

| Module | Location | Responsibility | To change it |
| --- | --- | --- | --- |
| Configuration | `config/site.json` | Name, URL, navigation, contacts, limits | Edit values |
| Pipeline | `config/pipeline.json` | Which checks and generators run, in what order | Add, remove, or reorder names |
| Crawler policy | `config/bots.json` | Which crawlers are welcomed | Edit the list |
| Suppressions | `config/suppressions.json` | Permanent opt-out and takedown registry | Add IDs |
| Redirects | `config/redirects.json` | Old-to-new URL rules | Add rules |
| Schemas | `src/schemas/` | Fields and rules for each entry type | Edit `common.js` (shared) or one block in `types.js` |
| Content | `content/<type>/` | One Markdown file per entry | Pure data |
| Static pages | `pages/` | About, policies, legal | Edit Markdown |
| Loader | `src/lib/load.js` | Reads and validates content into `ctx` | Swap to change storage (for example, a database) |
| Graph | `src/lib/graph.js` | Relations, backlinks, lineage edges | Edit inverse rules |
| Markdown | `src/lib/markdown.js` | Rendering, `[[links]]`, `[@citations]` | Edit syntax rules |
| Citations | `src/lib/citation.js` | Citation style for people and machines | Change format |
| Structured data | `src/lib/jsonld.js` | schema.org mappings | Change mappings |
| Serialization | `src/lib/serialize.js` | Entry as JSON and Markdown for machines | One place for all machine outputs |
| Public text | `src/lib/public-text.js` | What readers see: drops research-process sentences, gap notes, review and source-consultation fields | One place for the no-back-office rule |
| Layout | `src/render/layout.js` | Page shell, head metadata, header, footer | Edit shell |
| Components | `src/render/components.js` | Infobox, sources, relations, citation box | Edit one function |
| Type templates | `src/render/templates.js` | Infobox fields per type | Edit one type's block |
| Theme | `static/assets/tokens.css` | Colors, type, spacing | Edit tokens only |
| Styles | `static/assets/site.css` | Layout and components (tokens only) | Edit rules |
| Reading counts | `worker/`, `static/assets/flow.js` | Anonymous counts of how pages are read | See `docs/reading-counts.md`; set `analytics.readingCounts` to false to stop counting |
| Checks | `src/checks/` | One rule per file | Add a file and list it in the pipeline |
| Generators | `src/generators/` | One output per file | Add a file and list it in the pipeline |

## Generators

| Generator | Output |
| --- | --- |
| `static-assets` | Copies `static/` |
| `entry-pages` | `/<type>/<slug>/` HTML |
| `index-pages` | `/<type>/` listings |
| `static-pages` | `/<page>/` from `pages/` |
| `home-page` | `/` |
| `search-page` | `/search/` (Pagefind, runs in the browser) |
| `not-found` | `/404.html` |
| `markdown-twins` | `.md` copy of every entry and page |
| `llms-txt` | `/llms.txt`, `/llms-full.txt` |
| `data-json` | `/data/*.json`, `/data/entries/<type>/<slug>.json`, `/data/graph.json` |
| `sitemap` | `/sitemap.xml` |
| `feed` | `/feed.json`, `/feed.xml` |
| `robots` | `/robots.txt` |
| `security-headers` | `/_headers` (strict CSP and security headers) |
| `redirects` | `/_redirects` |

## Checks

Content checks run before every build and stop it on failure: `references`, `citations`, `summaries`, `quotes`, `gaps`, `style`, `analytics`, `suppressions`, plus schema validation in the loader. Site checks run on the built output with `npm run check:dist`: `internal-links`, `accessibility`.

## Linking system

The OD Wiki is a network, and it is built to keep getting denser:

- **Backlinks.** `src/lib/graph.js` turns relation fields and every `[[link]]` in entry text into edges. Each page shows the pages that point to it, without editing that page.
- **Planned links.** `src/lib/planned.js` reads planned IDs from `docs/content-plan.md`. Entries may link to a planned page before it exists; the link renders as plain text and becomes live when the page is published.
- **Link report.** `npm run links` (`src/tools/link-report.js`) writes `docs/link-report.md`: most-wanted planned pages ranked by how many entries point to them, unlinked mentions, weakly connected entries, and open gaps. Content runs build the most-wanted pages first; weekly linking runs fix the rest.

## Gaps

Every entry type shares an optional `gaps` list (`src/schemas/common.js`): facts the entry should have but cannot yet source. `gapsSection` in `src/render/components.js` shows only the plain items on the page under "Not yet confirmed about <subject>", with no explanation; `src/lib/serialize.js` includes the same items (never the notes) in machine outputs; the `gaps` check keeps them honest; and the link report lists every open gap.

## Quality report

`npm run audit` (`src/tools/quality-report.js`) writes `docs/quality-report.md`. It flags `[citation needed]` markers, gaps, uncited passages, sources cited in text that nobody recorded reading (`consulted`), unverified sources, long sentences, and stock phrases. The rules live in `src/lib/quality.js`, shared with the `style` check, which fails the build on stock phrases.

## Directory

The `listing` type (`content/directory/`) holds free, dated listings of conferences, networks, firms, and practitioners.

## Analytics

`analytics` in `config/site.json` turns on cookie-free Cloudflare Web Analytics. It widens the security policy for Cloudflare's beacon only, adds the beacon tag when a site token is set, and the `analytics` check requires the privacy page to disclose it.

## Workflow gate

`src/workflow/` holds the research, write, and review pipeline: standards per entry kind, hashing, the publish gate, and the plan order. `src/checks/workflow.js` blocks any published, non-legacy, unlocked entry that lacks a complete research file in `research/` and a passing review in `reviews/` tied to the entry's content by hash. `src/tools/workflow.js` is the CLI (`npm run workflow`). Settings are in `config/workflow.json`. Entries listed in `config/legacy-entries.json` are exempt until reworked and graduated. See `docs/workflow.md`.

## Moderation hooks

Every entry carries `review` (automated or human-reviewed, with a date) and `moderation` (`locked`, `locked_by`, `note`). Automation must never edit a locked entry. A future moderator dashboard reads and writes these same fields.

## Adding things

- **A new entry type:** add a block in `src/schemas/types.js` and an infobox in `src/render/templates.js`. Create `content/<folder>/`.
- **A new machine output:** add `src/generators/<name>.js` exporting `default (ctx) => {}` and list it in `config/pipeline.json`.
- **A new rule:** add `src/checks/<name>.js` returning a list of problems and list it in `config/pipeline.json`.
- **A new domain** (for example, employee relations): add it to `config/site.json` under `domains`, then tag entries. URLs do not change.


## Placeholder pages

`src/lib/stubs.js` finds every planned entry that a published entry links to, and `src/generators/stub-pages.js` gives each one a placeholder page at its final URL. A placeholder makes no claims: it shows the name, an "In progress" note, and the entries that mention it. Placeholders are noindex and stay out of search, index pages, the sitemap, feeds, llms.txt, /data, and Markdown twins. Publishing the real entry replaces the placeholder automatically. Remove `stub-pages` from `config/pipeline.json` to switch placeholders off; links to planned pages then render as plain text.
