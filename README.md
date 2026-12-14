# Felix for Pi

Felix planning, design, and workflow skills ported for the Pi agent harness.

## Skills

| Skill | Use |
|---|---|
| `felix:plan` | PRD, deep-dive, and planning mode |
| `felix:risk-check` | Rate change risk and apply merge gates |
| `felix:to-spec` | Write a PRD/spec document |
| `felix:to-tickets` | Break a spec into Linear tickets |
| `felix:domain-modeling` | Build a glossary and ADRs |
| `felix:grilling` | Challenge and sharpen ideas |
| `felix:wayfinder` | Navigate large uncertain efforts |
| `felix:codebase-design` | Software architecture design |
| `felix:improve-codebase-architecture` | Refactor planning |
| `felix:design` | UI/software design workflow |
| `felix:code-review` | Structured code review |
| `felix:setup` | Configure a repo for Felix workflows |
| `felix:prototype` | Runnable prototype/spike |
| `felix:retro` | Session retro |
| `felix:writing-for-agents` | Write prompts for agents |

## Extensions

| Command | Use |
|---|---|
| `/mode:plan` | Read-only planning mode (blocks `edit`/`write`) |
| `/mode:design` | Read-only design mode |
| `/mode:review` | Read-only review mode |
| `/mode:code` | Restore full coding tools |
| `/mode:off` | Restore normal tool access |
| `/visual-check <url-or-path> [compare]` | Capture and optionally compare a screenshot |

The `visual_check` tool is also available to the agent for automated visual regression checks.

## Install

```bash
pi install ./felix-pi
```
