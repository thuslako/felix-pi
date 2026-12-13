---
name: felix:setup
description: Configure this repo for Felix's planning and design workflows. Use once per repo before to-spec, to-tickets, wayfinder, or code-review.
---

# Setup

Write the per-repo configuration that other `felix:*` skills read.

## What to configure

- **Issue tracker**: Linear (team and project) or local files in `docs/issues/`.
- **Domain docs**: where `GLOSSARY.md` and ADRs live.
- **Checks**: the commands for lint, typecheck, unit, e2e, smoke, and visual tests.
- **Risk**: git host and autonomy preferences.

## 1. Explore

Read what exists. Do not assume.

- `git remote -v`: the repo name.
- `AGENTS.md` or `CLAUDE.md` at the repo root.
- `docs/agents/` for an earlier setup.
- `GLOSSARY.md`, `GLOSSARY-MAP.md`, `docs/adr/`, `src/*/docs/adr/`.
- Monorepo signals: `pnpm-workspace.yaml`, `package.json` workspaces, `packages/*`.
- Check commands: `package.json` scripts, `Makefile`, CI files.
- Linear: if the `linear-server` MCP is connected, list teams with `mcp__linear-server__list_teams`.

## 2. Ask

Take one section at a time. Lead each with the recommended answer.

**T. Tracker.** Ask: Linear or local files. Recommend Linear when the MCP server is connected, else local files.

**A. Linear team.** If the workspace has one team, use it without asking. Otherwise, ask which team.

**B. Linear project.** Propose a project named after the repo. Create it via `mcp__linear-server__save_project` only after the user agrees.

**C. Domain docs.** Use single-context (`GLOSSARY.md` and `docs/adr/` at root) unless there are monorepo signals; then offer multi-context.

**D. Checks.** Propose the command found for lint, typecheck, unit, e2e, smoke, and visual. Write `none` for any not found.

**E. Risk.** Propose `host: github` for a github.com remote, `host: gitlab` for GitLab, else `host: none`. Propose `autonomy: ask` as default.

## 3. Confirm and write

Show the user drafts of:

- The `## Agent skills` block with detected check commands.
- `docs/agents/issue-tracker.md`.
- `docs/agents/domain.md`.

Let them change the drafts before you write.

## Issue tracker doc

For Linear (`docs/agents/issue-tracker.md`):

```markdown
# Issue tracker

**Tracker:** Linear
**Team:** <team-id>
**Project:** <project-id>
**Label:** `ready-for-agent`

## Operations

- Create issue: `mcp__linear-server__save_issue`
- Get issue: `mcp__linear-server__get_issue`
- List issues: `mcp__linear-server__list_issues`
- Add blocker: set `blockedBy` relationship when saving issue
```

For local files (`docs/agents/issue-tracker.md`):

```markdown
# Issue tracker

**Tracker:** local files in `docs/issues/`

## Format

Each ticket is one Markdown file:

```text
---
title: <Ticket title>
status: open | closed
blocked-by: ["slug-1", "slug-2"]
parent: <spec slug>
---

## What to build

...

## Acceptance criteria

- [ ] ...
```
```
