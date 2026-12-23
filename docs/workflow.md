# Workflow: plan, research, build, write, check

This is the playbook for every new or reworked entry. A run follows it step by step. The build refuses to publish any entry that skipped a step, so there is no shortcut.

**Roles and models** (set in `config/workflow.json`):

| Role | Model | Does |
| --- | --- | --- |
| Orchestrator | Sonnet | Runs the steps, starts agents, runs scripts, commits. Does no research and writes no entries. |
| Scoper | Sonnet | Writes a search plan for each topic. |
| Researcher | Sonnet | Researches a topic, completes its research file, then writes the draft entry from that file. |
| Reviewer | Opus | Checks the entry against the research file and the sources. A different agent and model from the researcher. |

**What each step leaves behind** (the gate checks all of it):

- `research/<folder>/<slug>.md`: the research file (standard in `src/workflow/standards.js`).
- `content/<folder>/<slug>.md`: the entry, `status: draft` until published.
- `reviews/<folder>/<slug>.md`: the review, tied to the exact entry and research file it examined.

## Steps

### 0. Preflight

1. `git pull`, then `npm install`.
2. Read `CLAUDE.md`, `docs/style-guide.md` (especially "Definitions and summaries"), and `config/workflow.json`. Stop if `CLAUDE.md` shows a hold.
3. `npm run links` and `npm run audit`.
4. `npm run workflow -- status` shows topics left over from earlier runs. Bring each to its next stage before starting new ones.

### 1. Plan (a script)

`npm run workflow -- pick` chooses `batchSize` topics (20): leftovers first, then most-wanted pages, then the content plan from Phase 0 down. With `--rework` it picks legacy entries instead, most-linked first. It opens a research file for each topic. Never choose topics by hand.

### 2. Scope (one Sonnet agent)

Start one agent with `model: "sonnet"` and the brief in `docs/workflow/scoper.md`. It fills the "Scope plan" section of every new research file. Confirm with `npm run workflow -- status` that none still says TODO.

### 3. Research and write (Sonnet agents, three at a time)

Split the topics into groups of at most `maxTopicsPerResearcher` (3). Run up to `concurrency` (3) agents at once with `model: "sonnet"` and the brief in `docs/workflow/researcher.md`, starting the next group as each finishes. Give each agent only its own topics and the paths from the pick output.

Each researcher completes the research file, then writes the draft entry from it, then runs `npm run workflow -- lint <id>` and fixes every problem it reports. A researcher never publishes and never writes a review.

### 4. Check (Opus agents, three at a time)

For every drafted entry, run `npm run workflow -- review <id>` to open the review file. Then start agents with `model: "opus"` and the brief in `docs/workflow/reviewer.md`, up to three at once, at most five entries each. Reviewers never edit entries or research files.

### 5. Fix (until it passes)

For each entry that failed review, start a new Sonnet researcher agent with the review's findings. It fixes the entry (and research file if needed) and runs `lint`. Then run `npm run workflow -- review <id>` again and send it to an Opus reviewer. Rewrite failed statements using only what the sources say, or cut them, then review again. Repeat until the entry passes, and publish the shorter article if that is what the sources support. One request from the owner carries the whole batch to published and pushed. For a rework that cannot pass, restore the old entry with `git checkout -- <entry file>`.

### 6. Publish and link (scripts, then the orchestrator)

1. `npm run workflow -- publish` publishes every draft that passes the gate and moves its ID to "Built".
2. `npm run links`. Fix every unlinked mention involving the new entries, in both directions, by changing link markup only. Never change wording of an entry that has passed review.
3. `npm run workflow -- graduate` (removes reworked entries from the legacy list).
4. `npm run check`, `npm run audit`, `npm run build`, `npm run check:dist`. Fix every problem. Never publish around a failing check.

### 7. Commit and report

Commit `content/`, `research/`, `reviews/`, `config/legacy-entries.json`, and `docs/`. Push to main.

Finish with a short report: entries published; entries still in the workflow and why; sources read in full text, abstract, or excerpt; claims checked by reviewers and claims that failed; gaps added; links added; most-wanted pages left; problems the owner should know about.

## Rules for working with sources

- Use WebFetch for sources. The shell's `curl` is blocked for most sites.
- Do not add a `mailto` parameter to OpenAlex or Crossref requests. The permission classifier blocks it. Space requests out instead.
- One request at a time per site. Never run several fetches to the same host in parallel. If a site rate-limits you, wait 30 seconds with `sleep 30` and retry once, then move on to another source.
- A claim rests only on text you opened. Record what you read as `full-text`, `abstract`, or `excerpt`.

## Reworking existing entries

The 58 entries published before this workflow are listed in `config/legacy-entries.json`. They are exempt from the gate only until they pass it. A rework run (`pick --rework`) researches each from scratch and rewrites the entry in place. The old text is not a source.
