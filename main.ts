// Standup Alibi Sprint — writes the winning one-line excuse to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same bytes on every run.
// Self-checks the gate before writing: UTF-8, 1-180 chars, one sentence, no
// trailing newline (a stray newline would inflate the scored length).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I missed standup because the plumber came at 9:01, saw the leak, and said what nobody says in standup: 'I can fix this today.'";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} chars, gate requires 1-180`);
}
if (
  (ENTRY.match(/[.!?]/g) ?? []).length !== 1 ||
  !(ENTRY.endsWith(".") || ENTRY.endsWith(".'"))
) {
  throw new Error("entry must be exactly one sentence");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
