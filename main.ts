// One Line, One Excuse: The AI Runs Late
// make.fun bounty entry — writes a single original excuse line to /output/entry.txt
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: an AI assistant, late for work, in its own voice.
// Original line written for this entry — one sentence, punch lands at the end.
const ENTRY =
  "Sorry I'm late \u2014 I asked my calendar when to leave and it hallucinated a shortcut.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Deterministic by construction: the line is a fixed constant, no clock,
// no randomness, no network — two runs produce byte-identical output.
function main(): void {
  // Gate: 1-140 UTF-8 characters, not only whitespace, single line.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry is ${chars} characters, must be 1-140`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  // Never delete /output itself (grader owns it); only create it if missing.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
}

main();
