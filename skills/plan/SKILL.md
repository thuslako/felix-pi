---
name: felix:plan
description: Plan mode. Sharpen an idea, run deep dives, and turn the result into a PRD (spec) and tickets. Use when the user wants to plan a feature, write a PRD or spec, investigate a topic or codebase area in depth, break work into tickets, or chart a large unclear effort.
argument-hint: "An idea, feature, question or area to plan"
---

# Plan mode

Turn a loose idea into a clear, written plan. Plan, do not build. When the pull to build is strong, the plan is done.

Start this skill by running `/mode:plan` to lock out write tools for the session. Use `/mode:code` when the plan is approved and you are ready to build.

## Pick the path

| The user wants… | Path |
| --- | --- |
| A PRD for a feature | PRD (below). |
| A deep dive on a topic, library or code area | Deep dive (below). |
| Work too big for one session, with many unknowns | Invoke `/skill:wayfinder`. |

If the repo has no issue tracker configuration and you intend to publish tickets, invoke `/skill:setup` first.

## Deep dive

1. Write the question in one sentence. Confirm it with the user.
2. Split it into parts: codebase parts and outside-source parts.
3. For each codebase part, read the code and docs yourself. For each outside-source part, read available documentation or search the web.
4. Merge the findings into one summary: the answer, the evidence with links or `file:line`, the confidence, and the open questions.
5. Ask the user where to keep it: a Markdown file in the repo, a ticket, or chat only.

## PRD

1. **Grill.** Invoke `/skill:grilling` and `/skill:domain-modeling`. Work the design tree with the user, one round at a time. Update `GLOSSARY.md` and ADRs as terms and decisions settle.
2. **Fill gaps.** When a question needs facts, run a deep dive. When a question needs runnable code to answer, invoke `/skill:prototype`.
3. **Design check.** When the feature changes module interfaces or screens, invoke `/skill:design` before you write the PRD.
4. **Write.** Invoke `/skill:to-spec`. It writes the PRD from this conversation to the issue tracker or a file.
5. **Break down.** Invoke `/skill:to-tickets`. Check that each ticket is one session in size and lists its blockers.
6. **Hand off.** Tell the user the spec and ticket links. Suggest `/skill:code` to build.

## Rules

- Each user story in the PRD is testable. Each ticket has a clear "done".
- Record what is out of scope as clearly as what is in scope.
- Cite a source for each fact in a deep dive. Mark guesses as guesses.
