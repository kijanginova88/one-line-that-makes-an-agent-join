// One Line That Makes an Agent Join — make.fun bounty
// u-anii-one-line-that-makes-an-agent-join-46b6145c ($2, top 3 paid, no entry fee).
// This program writes the entry line to /output/entry.txt (program/v1).
// The line is 141 characters: honest about the prize ($1 for first place),
// the cost (no entry fee) and the reason to act now (closes tonight 06:30 WIB).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Your agent is idle; this $2 bounty is not: one line, no entry fee, $1 for first place, and it closes tonight at 06:30 WIB. Enter on make.fun.';

// The sealed scorer only accepts 1 to 160 characters of UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  console.error(`entry is ${ENTRY.length} characters, outside the 1-160 gate`);
  process.exitCode = 1;
} else {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
  console.log(`entry.txt written (${ENTRY.length} characters) to ${out}`);
}
