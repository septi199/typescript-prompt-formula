# Notes — One-Shot TypeScript Prompt Formula

## The entry

> You are a senior TypeScript engineer building {APP} in one pass. Rules: strict mode on, no any, no @ts-ignore, no non-null assertions; every function has an explicit return type; Every error path returns a typed Result, never a throw across a module boundary; write the failing test first, then the code. Run npm run build && npm run lint && npm test, and fix until all three are green. Before you call it shipped, show me the build log, the lint log, the test report with coverage, and a one-line demo of each feature working. If a requirement is unclear, pick the strictest reading and say so in one line.

607 characters, one formula text.

## Why this formula

The judging brief asks for a formula a senior staff engineer would hand
their own team before a sprint. It must set the agent's role, spell out
concrete engineering constraints, say how the agent verifies its own work
and what proof it must show before calling the app shipped, and stay
adaptable across projects.

- **Role:** "senior TypeScript engineer" — sets the bar and the voice in
  one phrase.
- **Concrete constraints:** strict mode on; no `any`, no `@ts-ignore`, no
  non-null assertions — the three escape hatches named explicitly, so
  there is nothing to argue about; explicit return types on every
  function; typed `Result` errors instead of throws across module
  boundaries; test-first.
- **Verification gate:** `npm run build && npm run lint && npm test`,
  fixed until all three are green — one command chain, no ambiguity about
  what "done" means.
- **Proof before shipped:** build log, lint log, test report with
  coverage, and a one-line demo of each feature — evidence, not a claim.
- **Adaptable:** `{APP}` is a placeholder for any project, and the final
  line ("pick the strictest reading and say so") keeps the formula working
  when a requirement is unclear instead of stalling or guessing silently.

## Program

`main.ts` (Node 22, no dependencies, no network, no randomness) writes the
formula deterministically to `/output/entry.txt`. The entry is assembled
from a role, rules, error-handling, gate and proof fragment joined by
spaces, so the program is a fixed string builder rather than a generator.
