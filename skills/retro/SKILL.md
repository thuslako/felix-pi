---
name: felix:retro
description: Conduct a retrospective on a coding session. Use at the end of a session or when the user asks for a retro.
argument-hint: "A session or topic to retrospective on"
---

# Retro

Conduct a retrospective on a coding session, looking for improvements to the agent's environment.

## Steps

1. **Identify the session.** Use the current session unless the user names another. Read the transcript or repo history for evidence.

2. **Look for candidates** in these categories:

- **Navigation**: how easy was it to find the right files? Would a navigation pointer in `AGENTS.md` or `CLAUDE.md` help?
- **Automated checks**: are there checks that could catch mistakes the agent made? Is there *no* guardrail at all?
- **Coding standards**: should `CODING_STANDARDS.md` get a new rule or clarification? Prefer automated checks for mechanical rules; reserve standards for judgement calls.
- **AGENTS.md bloat**: are there steering instructions that should move to standards or a skill instead?
- **Tool economy**: were there expensive or redundant tool calls?
- **No-ops**: instructions in steering files that don't actually change behaviour.
- **Merge friction**: did parallel work collide because of a shared append point?
- **Information access**: was there crucial information the agent could not reach?

3. **Give each candidate an owner.** Most go in the repo you worked in (checks, docs, pointers). Items that are about the `felix:*` skills themselves are candidates for updating this package.

4. **Present the candidates** to the user, in order of severity, with the owner and a concrete proposed fix.

5. **Apply repo fixes** if the user approves. Skill fixes go in this package (`felix-pi`) and should be made with user approval.
