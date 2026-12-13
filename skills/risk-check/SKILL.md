---
name: felix:risk-check
description: Rate a change low, medium or high risk and name the checks it needs. Use before coding a ticket, after coding a diff, when scope creeps, and before any merge or push.
---

# Risk check

This skill owns the rating rules. Other skills call it and do not copy these rules.

## Levels

- **low**: docs, comments, typos, tested internal refactors. Normal flow.
- **medium**: full `/skill:code-review`, then a manual merge decision.
- **high**: full review plus a rollback plan in the PR, then a manual merge decision.

## Factors

Rate each factor. A factor with no trigger rates low.

| Factor | Medium if | High if |
| --- | --- | --- |
| Blast radius | One shared module or one feature | Core path, many callers, or all users |
| Reversibility | Revert needs a manual step | Revert cannot fully undo it (data, emails, payments) |
| Data | New field, non-destructive migration | Destructive migration, data deleted or rewritten |
| Security | Touches input validation or permissions | Touches auth, secrets, crypto or access control |
| Public contract | Adds to a public API or config | Breaks or removes a public API, CLI flag or schema |
| Dependencies | Minor version bump | New dependency, or a major version bump |
| Test cover | Changed code is partly tested | Changed code has no tests |
| Infra / deploy | Build or CI config | Infra, deploy scripts, env or production config |

Add every factor from `extra-factors` in the repo's `### Risk` config (`AGENTS.md`, `CLAUDE.md`, or project docs). Rate it like the table.

## Combine

The highest triggered factor sets the level. Many small risks do not add up. When unsure, pick the higher level.

## Rating points

1. **Forecast**: rate the ticket before coding.
2. **Diff rating**: rate the real diff after coding.
3. **Final level** = max of the two.

Automatic changes only raise the level.

The user may raise or lower any rating. Record each override with its reason.

## Re-rate

If the change touches a file outside the ticket, a protected path, or now costs money or deletes data, re-rate. Stop and ask the user when the new level would mean a delete or cost.

## Checks per level

| Level | Required checks |
| --- | --- |
| Low | lint, typecheck, tests for the changed area |
| Medium | low + full unit suite + new tests for changed behaviour |
| High | medium + integration/e2e + migration dry run (if any) + rollback check |

At every level, a diff that touches UI also needs a visual check.

Use the commands in the repo's `### Checks` config. Fast checks first; stop at the first failure and report it.

## Merge considerations

Pi asks before destructive or costly actions. Before pushing, opening a PR, or merging:

- Stop and ask when the change costs money or deletes something.
- Require review and passing checks for medium/high changes.
- Never force-push or rewrite pushed history without explicit user approval.

## Output

- **Level**: low, medium or high.
- **Factors**: each triggered factor, with its reason.
- **Overrides**: each one, with its reason (omit when none).
- **Required checks**: the list for the level, each marked with its result or "skipped".
