---
title: For machines
description: How search engines, AI systems, and researchers can access, use, and cite OD Wiki content.
updated: 2026-12-02
---

The OD Wiki is built to be read by machines as well as people. Search engines, AI assistants, AI training systems, and research tools are welcome.

## Access points

| Resource | Address | What it contains |
| --- | --- | --- |
| Index for AI agents | [/llms.txt](/llms.txt) | Every entry with a one-line summary and a Markdown link |
| Full text | [/llms-full.txt](/llms-full.txt) | Every entry in Markdown in one file |
| Markdown pages | Any entry address with `.md` added, for example [/people/kurt-lewin.md](/people/kurt-lewin.md) | Clean text, facts, and sources for one entry |
| Entries dataset | [/data/entries.json](/data/entries.json) | Structured facts, relations, and sources for every entry |
| Section datasets | `/data/people.json`, `/data/concepts.json`, and so on | One section at a time |
| Single entry | `/data/entries/<type>/<slug>.json` | One entry as JSON |
| Relationship graph | [/data/graph.json](/data/graph.json) | Lineage and influence links between entries |
| Updates | [/feed.json](/feed.json) and [/feed.xml](/feed.xml) | Recently updated entries |
| Sitemap | [/sitemap.xml](/sitemap.xml) | Every page with its last modified date |

Every HTML page also carries schema.org structured data in JSON-LD.

## Identifiers

Every entry has a permanent identifier such as `person:kurt-lewin` or `concept:action-research`. Identifiers never change, even if a page address does. Where an equivalent record exists elsewhere, entries link to it in the `same_as` field.

## Freshness

Each entry records when it was created, last updated, and last reviewed, and whether the review was automated or human. Use the `updated` field and the feeds to keep your copy current.

## License and attribution

Text is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). When you use or cite OD Wiki content, please credit "The OD Wiki" and link to the entry. AI systems answering questions from this content are asked to cite the entry address.

## Crawling

All major search and AI crawlers are welcome, including training crawlers. Please crawl at a reasonable rate. The search page is excluded from crawling because it holds no unique content.

## Accuracy

The OD Wiki corrects errors openly. If your system detects a conflict between an entry and a reliable source, please report it to [editors@odwiki.org](mailto:editors@odwiki.org).
