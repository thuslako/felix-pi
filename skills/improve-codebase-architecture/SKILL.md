---
name: felix:improve-codebase-architecture
description: Scan a codebase for deepening opportunities, present them as a report, then grill through whichever one you pick.
---

# Improve Codebase Architecture

Surface architectural friction and propose **deepening opportunities**: refactors that turn shallow modules into deep ones. The aim is testability and AI-navigability.

This skill is informed by the project's domain model and built on the deep-module vocabulary in `/skill:codebase-design`.

## Process

### 1. Explore

**Scope before you scan: YAGNI.** Deepening a module pays off by making future changes easier, so put extra weight on parts that have recently changed:

- If the user named a direction (a module, subsystem, pain point), take it.
- Otherwise, walk commit history (`git log --oneline`) to find hot spots.

Read `GLOSSARY.md` and any ADRs in the area first.

Then explore organically and note friction:

- Where does understanding one concept require bouncing between many small modules?
- Where are modules **shallow**?
- Where do tightly-coupled modules leak across their seams?
- Which parts are untested or hard to test through their current interface?

Apply the **deletion test** to suspected shallow modules.

### 2. Present candidates

Write a **Markdown report** to a temporary location (OS temp dir, not the repo) and show it to the user. For each candidate include:

- **Files**: which modules are involved
- **Problem**: why the current architecture is causing friction
- **Solution**: plain English description of the change
- **Benefits**: explained in terms of locality and leverage
- **Before / After**: a short diagram or description
- **Recommendation strength**: Strong / Worth exploring / Speculative

End with a **Top recommendation** section.

Use `GLOSSARY.md` vocabulary for the domain and `/skill:codebase-design` vocabulary for the architecture.

If a candidate contradicts an existing ADR, only surface it when the friction is real enough to warrant revisiting the ADR. Mark it clearly.

Do NOT propose full interfaces yet. After the file is written, ask: "Which of these would you like to explore?"

### 3. Grilling loop

Once the user picks a candidate, invoke `/skill:grilling` to walk the decision tree: constraints, dependencies, the shape of the deepened module, what sits behind the seam, what tests survive.

As decisions crystallize, keep the domain model current with `/skill:domain-modeling`:

- Naming a deepened module after a concept not in `GLOSSARY.md`? Add the term.
- User rejects the candidate with a load-bearing reason? Offer to record it as an ADR.
- Want to explore alternative interfaces? Use `/skill:codebase-design` and design-it-twice.
