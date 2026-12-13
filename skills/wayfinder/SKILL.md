---
name: felix:wayfinder
description: Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets, and resolve them one at a time until the way to the destination is clear.
argument-hint: "A large unclear effort or destination to chart"
---

# Wayfinder

A loose idea has arrived, too big for one agent session, and wrapped in fog: the way from here to the **destination** isn't visible yet. Wayfinding is about finding that way, not charging at the destination. This skill charts the way as a **shared map** on the repo's issue tracker, then works its **decision tickets** (questions whose resolution is a decision, not slices of a build to execute) one at a time until the route is clear.

## Plan, don't do

Wayfinder is **planning** by default: each ticket resolves a decision, and the map is done when the way is clear, with nothing left to decide before someone goes and does the thing. The pull to just do the work is usually the signal you've reached the edge of the map and it's time to hand off.

## Refer by name

Every map and ticket is an issue, so it has a **name**: its title. In everything the human reads, refer to it by that name, never by a bare id or number.

## The Map

The map is a single issue on this repo's issue tracker, labelled `wayfinder:map`. Its tickets are child issues of the map.

The map is an **index**, not a store. It lists the decisions made and points at the tickets that hold their detail; a decision lives in exactly one place, its ticket, so the map never restates it, only gists it and links.

Read `docs/agents/issue-tracker.md` for the tracker format. If it does not exist, invoke `/skill:setup` first.

### The map body

```markdown
## Destination

<what reaching the end of this map looks like>

## Notes

<domain; skills every session should consult; standing preferences>

## Decisions so far

- [<closed ticket title>](link): <one-line gist of the answer>

## Not yet specified

<!-- in-scope fog you can't ticket yet -->

## Out of scope

<!-- work ruled beyond the destination -->
```

### Tickets

Each ticket is a **child issue** of the map. Its body is the question, sized to one agent session:

```markdown
## Question

<the decision or investigation this ticket resolves>
```

Each ticket carries a `wayfinder:<type>` label, one of `research`, `prototype`, `grilling`, `task`.

Blocking uses the tracker's native dependency relationship when available. A ticket is **unblocked** when every ticket blocking it is closed; the **frontier** is the open, unblocked children, the edge of the known.

## Ticket Types

- **Research** (AFK): Reading docs, APIs, or local resources to surface a fact a decision waits on. Use when knowledge outside the current working directory is required.
- **Prototype** (HITL): Raise the fidelity of the discussion by making a cheap, rough artifact to react to. Use when "how should it look" or "how should it behave" is the key question.
- **Grilling** (HITL): Conversation. The default case. Use `/skill:grilling` and `/skill:domain-modeling`.
- **Task** (HITL or AFK): Manual work that must happen before a decision can be made: nothing to decide, prototype, or research, but discussion is blocked until it's done. The agent drives it alone where it can; otherwise it hands the human a precise checklist.

## Fog of war

The map is deliberately incomplete: don't chart what you can't yet see. Beyond the live tickets lies the **fog of war**: decisions and investigations you can tell are coming but can't yet pin down.

The map's **Not yet specified** section holds that dim view. The test for **fog vs ticket** is whether you can state the question precisely *now*, not whether you can answer it now.

## Out of scope

Fog only ever gathers *toward* the destination. Work beyond the destination is **out of scope**. Ruling something out of scope is a scoping act, not a step on the route. When a ticket turns out to sit past the destination, close it and record one line in **Out of scope**.
