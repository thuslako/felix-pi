---
name: felix:to-tickets
description: Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker.
argument-hint: "A spec reference, issue number, or feature to break down"
---

# To Tickets

Break a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices, each declaring the tickets that **block** it.

Read `docs/agents/issue-tracker.md` for the tracker (Linear or local files) and its labels. If it does not exist, invoke `/skill:setup` first.

## Process

### 1. Gather context

Work from whatever is already in the conversation context. If the user passes a reference (a spec path, an issue number or URL) as an argument, fetch it and read its full body and comments.

### 2. Explore the codebase (optional)

If you have not already explored the codebase, do so to understand the current state. Ticket titles and descriptions should use the project's domain glossary vocabulary and respect ADRs in the area you're touching.

Look for opportunities to prefactor the code to make implementation easier. "Make the change easy, then make the easy change."

### 3. Draft vertical slices

Break the work into **tracer bullet** tickets.

<vertical-slice-rules>

- Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer.
- A completed slice is demoable or verifiable on its own.
- Each slice is sized to fit in a single fresh context window.
- Any prefactoring should be done first.

</vertical-slice-rules>

Give each ticket its **blocking edges**: the other tickets that must complete before it can start. A ticket with no blockers can start immediately.

**Shared append points** break parallel tickets. A shared append point is one spot that every ticket edits: a hand-kept test list, a registry, a changelog, a version string. Tickets that run in parallel all conflict there. Before you draft slices, name each shared append point and remove it: make it auto-discovered or one file per ticket, in a prefactor ticket that blocks the rest. A version bump stays one ticket, blocked by every other ticket.

**Wide refactors are the exception to vertical slicing.** A wide refactor is one mechanical change whose blast radius fans across the whole codebase, so a single edit breaks many call sites at once and no vertical slice can land green. Sequence it as **expand–contract**: add the new form beside the old, migrate call sites in batches, then delete the old form once no caller remains.

### 4. Quiz the user

Present the proposed breakdown as a numbered list. For each ticket, show:

- **Title**: short descriptive name
- **Blocked by**: which other tickets (if any) must complete first
- **What it delivers**: the end-to-end behaviour this ticket makes work

Ask the user:

- Does the granularity feel right? (too coarse / too fine)
- Are the blocking edges correct?
- Should any tickets be merged or split?

Iterate until the user approves.

### 5. Publish the tickets

For **Linear**, create issues using the `mcp__linear-server__save_issue` tool. Create blockers first, then dependents, setting `blockedBy` relationships when the tool supports them. Apply the `ready-for-agent` label unless the user says otherwise.

For **local files**, create one file per ticket in `docs/issues/<slug>.md` with `blocked-by` and `parent` frontmatter.

Work the **frontier**: any ticket whose blockers are all done.

<ticket-template>

# <Ticket title>

**What to build:** the end-to-end behaviour this ticket makes work, from the user's perspective, not a layer-by-layer implementation list.

**Blocked by:** the identifiers and titles of the tickets that gate this one, or "None (can start immediately)".

- [ ] Acceptance criterion 1
- [ ] Acceptance criterion 2

</ticket-template>

Do not close or modify the parent issue/spec.
