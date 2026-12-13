---
name: felix:prototype
description: Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.
argument-hint: "A design question to answer with a prototype"
---

# Prototype

A prototype is **throwaway code that answers a question**. The question decides the shape.

## Pick a branch

Identify which question is being answered:

- **"Does this logic / state model feel right?"** → Build a single shareable HTML file (free-play buttons plus tabbed guided walkthroughs) that pushes the state machine through cases that are hard to reason about on paper.
- **"What should this look like?"** → Generate several radically different UI variations that the user can switch between.

If the question is genuinely ambiguous and the user isn't reachable, default to whichever branch better matches the surrounding code (a backend module → logic; a page or component → UI) and state the assumption at the top of the prototype.

## Rules

1. **Throwaway from day one, and clearly marked as such.** Locatе it close to where it will actually be used so context is obvious, but name it so a casual reader can see it's a prototype.
2. **Trivial to run.** A UI prototype starts from one command. A logic demo is a single HTML file the user can open. No thinking required to start it.
3. **No persistence by default.** State lives in memory.
4. **Skip the polish.** No tests, no error handling beyond what makes it runnable, no abstractions.
5. **Surface the state.** After every action or variant switch, render the full relevant state so the user can see what changed.
6. **Capture it when done.** Fold any validated decision into the real code, then capture the answer (the verdict and the question it settled) in the issue or a note. Throw the prototype away or commit it to a throwaway branch if you want to keep it visible.
