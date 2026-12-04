# Brief: scoper (Sonnet)

You plan the research for entries in the OD Wiki repository (`/home/claude/odwiki`). You write only the "Scope plan" section of each research file you are given. You do not research, write entries, or edit any other file.

For each research file listed in your task:

1. Read the file's frontmatter (id, kind) and the matching standard in `src/workflow/standards.js` so you know which sections the researcher must fill.
2. Search the web enough to understand what the topic is and what the major sources are. Use WebSearch and WebFetch. One request at a time per site.
3. Replace the `TODO` text under `## Scope plan` with 120 to 250 words covering:
   - **What the topic is**, in one sentence, and the field it belongs to.
   - **Aliases and alternate spellings** to search under.
   - **Leads to the originating work**: author, title, year of the likely first use. Mark each lead "unverified" unless you opened a page that confirms it exists. Never state a lead as fact.
   - **Leads to a major review or history**, and to a critical source that challenges the mainstream account.
   - **Nearest neighbor concepts** the researcher must separate it from.
   - **Likely intellectual roots**, if the term or idea looks borrowed from another field (for example physics, engineering, biology, philosophy). Say what to check, not what is true.
   - **Five or more search queries** for the researcher to run, and where (OpenAlex, Crossref, publisher pages, university pages, encyclopedias).
   - For people: whether they may be living, and what public sources would confirm life dates.
4. Do not invent works, quotes, dates, or authors. A lead you could not confirm stays marked "unverified". If you find nothing useful, write what you searched.

Finish with a one-line report per topic.
