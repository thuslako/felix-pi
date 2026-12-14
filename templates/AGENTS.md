# Agent configuration

Project-specific instructions for agents working in this repository.

## Package manager

- Primary package manager: [yarn / npm / pnpm]
- Do not mix lockfiles. If both `package-lock.json` and `yarn.lock` exist, prefer [yarn].

## Checks

Run these in order before committing:

1. `pnpm lint` (or equivalent)
2. `pnpm typecheck`
3. `pnpm test`

## Protected paths

- Do not edit `.env` files.
- Do not force-push to `main`.
- Do not delete migration files without asking.

## Risk overrides

| Area | Default level | Reason |
|---|---|---|
| CSS tokens | low | generated, tested |
| API route changes | medium | affects callers |
| Database migrations | high | cannot be undone |

## Decisions

Architectural decisions live in `docs/decisions/`. Read them before reversing a choice.
