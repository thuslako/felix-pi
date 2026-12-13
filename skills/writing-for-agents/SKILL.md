---
name: felix:writing-for-agents
description: Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.
---

# Writing for Agents

Reference for writing any document an agent consumes: a skill, an `AGENTS.md` / `CLAUDE.md`, or any doc reached by a pointer.

## Context pointers

A **context pointer** is a reference held in the agent's context that names out-of-context material. A skill's description is one; a line in `AGENTS.md` naming a doc is the same object. The pointer's wording decides when the agent reaches the material, and how reliably. A must-have target behind a weakly worded pointer is a variance bug: sharpen the wording first, and inline the material only if sharpening fails.

A pointer does two jobs: state what the material is, and list the **branches** that should trigger reaching it.

## The two loads

Every document spends one of two budgets:

- **Context load** is the cost of always-loaded material on the agent's window.
- **Cognitive load** is the cost on the human: which documents exist and when to reach for each. Spend it where human judgement matters.

## Information hierarchy

A document is built from two content types: **steps** and **reference**. Decisions about where each piece sits:

1. **In-file step**: what the agent does, in order.
2. **In-file reference**: consulted on demand.
3. **Disclosed reference**: separate file, reached by a pointer, loaded only when the pointer fires.

**Progressive disclosure** moves material down the ladder so the top stays legible. Branching is the cleanest disclosure test: inline what every branch needs; push behind a pointer what only some branches reach.

**Co-location** keeps a concept's definition, rules, and caveats under one heading rather than scattered.

**Sprawl** is the failure mode: a document too long even when every line is live. Cure it with the ladder and by splitting by branch or sequence.

## Steps and completion criteria

Every step ends on a **completion criterion**. The strongest criteria are both checkable and exhaustive. Sharpen the bound first; only hide later steps if the bound is irreducibly fuzzy.

## When to split

Split only when the cut earns it:

- **By sequence**: split where post-completion steps tempt the agent to rush the current one.
- **By invocation**: skills that have very different entry points.

## Leading words

A **leading word** is a compact concept already in the model's pretraining that anchors behaviour in the fewest tokens. Examples: _fog of war_, _tracer bullets_, _deep module_. Reuse existing words before coining new ones; made-up words cost definition tokens and recruit no priors.

**Negation** is the failure mode beside this: steering by prohibition activates the forbidden concept. Phrase the target positively instead.

## Pruning

- Keep each meaning in a **single source of truth**.
- The **environment** is a source of truth too (`package.json`, config, directory layout). Don't cache what the agent can look up easily.
- Check every line for **relevance**; remove stale layers.
- Hunt **no-ops**: sentences that don't change behaviour versus the default. Delete the whole sentence, not just words.
