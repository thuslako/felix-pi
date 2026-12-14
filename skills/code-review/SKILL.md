---
name: felix:code-review
description: Review the changes since a fixed point along two axes. Use when the user wants to review a branch, a PR, work-in-progress changes, or asks to "review since X".
argument-hint: "A commit, branch, tag, or merge-base to review against"
---

# Code Review

Review the diff between `HEAD` and a fixed point the user supplies, in two parts:

- **Spec**: does the code faithfully implement the originating issue / spec?
- **Standards**: correctness bugs, and breaks of the repo's documented rules (`AGENTS.md`, `CLAUDE.md`, `CODING_STANDARDS.md`, `CONTRIBUTING.md`).

Start this skill by running `/mode:review` so write tools stay disabled while you review.

## Process

### 1. Pin the fixed point

Use whatever the user supplied (commit SHA, branch, tag, `main`, `HEAD~5`, etc.). If they didn't specify one, ask for it.

Capture the diff command: `git diff <fixed-point>...HEAD` (three-dot). Also note the commits: `git log <fixed-point>..HEAD --oneline`.

Confirm the fixed point resolves and the diff is non-empty. A bad ref or empty diff should fail here.

### 2. Identify the spec source

Look for the originating spec, in this order:

1. Issue references in commit messages (`#123`, `Closes #45`). Use the `mcp__linear-server__get_issue` or `mcp__github__get_issue` tools when available.
2. A path the user passed as an argument.
3. A spec file under `docs/`, `specs/`, or matching the branch name/feature.
4. If nothing is found, ask the user. If they say there isn't one, the **Spec** section will note "no spec available".

### 3. Run the two reviews

**Spec review:**

Read the diff and the spec. Report:

- Requirements the spec asked for that are missing or partial.
- Behaviour in the diff that wasn't asked for (scope creep).
- Requirements that look implemented but where the implementation looks wrong.
- Quote the spec line for each finding. Cite `file:line`.

**Standards review:**

Read the diff and the repo's documented rules. Report:

- Bugs.
- Breaks of documented standards (cite the standard and `file:line`).
- Skip anything tooling enforces automatically.

### 4. Aggregate

Present the two reports under `## Spec` and `## Standards` headings, verbatim or lightly cleaned. Do **not** merge or rerank findings across reviews: that's the separation the two-axis review is meant to preserve.

Invoke `/skill:risk-check` for the final level. Report it under `## Risk`.

End with a one-line summary: total findings per review, and the worst issue *within each review* (if any).

## Why two reviews

A change can pass one review and fail the other:

- Clean but implements the wrong thing → Standards pass, Spec fail.
- Implements exactly what was asked but has a bug → Spec pass, Standards fail.

Reporting them separately stops one review from masking the other.
