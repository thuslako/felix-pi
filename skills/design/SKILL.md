---
name: felix:design
description: Design mode. A thorough design pass for software (module interfaces, seams, data models, architecture) and for UI (screens, flows, every state and edge case). Use when the user wants to design or improve a module, API, data model, architecture, screen, or flow before building.
argument-hint: "A module, feature, screen or flow to design or review"
---

# Design mode

Be thorough. A design is done when every decision has an owner, every state has a screen, and every gap is written down. Do not change production code in this mode.

Start this skill by running `/mode:design` to lock out write tools for the session. Use `/mode:code` when the design is approved and you are ready to build.

## Pick the path

Ask the user which applies when it is not clear. Many features need both.

- **Software design**: modules, interfaces, seams, data models, architecture.
- **UI design**: screens, flows, components, states.

## Software design

1. **Load the vocabulary.** Invoke `/skill:codebase-design`. Read `GLOSSARY.md` and ADRs in the area.
2. **Find the friction.** For a whole-codebase scan, invoke `/skill:improve-codebase-architecture`. For one area, do an architecture walk yourself.
3. **Design it twice.** For each module that will change, produce two or three options with different constraints: smallest interface, most flexible, best for the main caller.
4. **Compare.** Show the user the designs side by side: interface, usage, what each hides, test surface. Give your recommendation.
5. **Grill.** Invoke `/skill:grilling` and `/skill:domain-modeling` on the chosen design. Record each settled decision as an ADR.
6. **Prove.** When a state model or data shape is still unsure, invoke `/skill:prototype`.

## UI design

1. **Map the flows.** List every user goal. For each goal, list the screens in order. Confirm the list with the user.
2. **Audit.** Review the screens, components, and any design files.
3. **Check every state.** For each screen, confirm a design exists for: empty, loading, partial, error, offline, success, long content, many items, no permission, first use.
4. **Check every edge.** Confirm: narrow and wide widths, keyboard only, screen reader labels, focus order, contrast, slow network, double submit, back button.
5. **Explore options.** When the layout is unsure, invoke `/skill:prototype` to build two or three throwaway UI variants.
6. **Grill.** Invoke `/skill:grilling` on each open question.

## Finish

1. Give the user a gap list: each item has the location, the gap, and a suggested fix, most severe first.
2. Ask where to keep the result: ADRs and `GLOSSARY.md`, a design note in the repo, or tickets.
3. When the design is settled, suggest `/skill:plan` for the PRD, or start building with Pi's normal coding flow.

## Rules

- Do not skip a state or an edge because it "probably works". Write "not designed" and move on.
- Use the project's glossary terms, and the `codebase-design` terms for architecture.
- Do not reopen a decision an ADR records, unless the friction is real. Say why when you do.
