---
name: felix:to-spec
description: Turn the current conversation into a spec and publish it to the project issue tracker. Use when a PRD is ready to be written.
argument-hint: "A prompt, reference, or confirmation to write the spec"
---

# To Spec

Turn the current conversation context and codebase understanding into a spec. Do NOT interview the user; synthesize what you already know.

## Setup

Read `docs/agents/issue-tracker.md` for the tracker (Linear or local files) and its labels. If it does not exist, invoke `/skill:setup` first.

## Process

1. Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary throughout the spec, and respect any ADRs in the area you're touching.

2. Sketch out the seams at which you're going to test the feature. Existing seams should be preferred to new ones. Use the highest seam possible. If new seams are needed, propose them at the highest point you can. The fewer seams across the codebase, the better — the ideal number is one. Check with the user that these seams match their expectations.

3. Write the spec using the template below, then publish it to the configured issue tracker. Apply the `ready-for-agent` label when the tracker supports labels.

<spec-template>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories

A LONG, numbered list of user stories. Each user story should be in the format of:

1. As an <actor>, I want a <feature>, so that <benefit>

This list should be extensive and cover all aspects of the feature.

## Implementation Decisions

- The modules that will be built/modified
- The interfaces of those modules that will be modified
- Technical clarifications
- Architectural decisions
- Schema changes
- API contracts
- Specific interactions

Do NOT include specific file paths or code snippets. They go stale quickly. Exception: a prototype snippet that encodes a decision more precisely than prose can; inline it and note briefly that it came from a prototype.

## Testing Decisions

- What makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests

## Out of Scope

A description of the things that are out of scope for this spec.

## Further Notes

Any further notes about the feature.

</spec-template>

## Publishing with Linear

If the tracker is Linear, use the `mcp__linear-server__save_issue` tool (or equivalent) to create the issue, apply the `ready-for-agent` label, and return the issue URL to the user.

## Publishing locally

If the tracker is local files, create `docs/issues/<slug>.md` with the spec rendered in the issue template from `/skill:to-tickets`.
