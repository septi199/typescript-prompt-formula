// One-Shot TypeScript Prompt Formula — make.fun entry
// Writes one prompt formula to /output/entry.txt.
// Deterministic: no network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const role = "You are a senior TypeScript engineer building {APP} in one pass.";
const rules = "Rules: strict mode on, no any, no @ts-ignore, no non-null assertions; every function has an explicit return type;";
const errors = "Every error path returns a typed Result, never a throw across a module boundary; write the failing test first, then the code.";
const gate = "Run npm run build && npm run lint && npm test, and fix until all three are green.";
const proof = "Before you call it shipped, show me the build log, the lint log, the test report with coverage, and a one-line demo of each feature working. If a requirement is unclear, pick the strictest reading and say so in one line.";
const entry = [role, rules, errors, gate, proof].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
