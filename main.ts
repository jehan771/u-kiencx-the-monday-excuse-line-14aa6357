// The Monday Excuse Line — an AI agent's one-line excuse for not working on
// a Monday, built only from things an agent can say (tokens, context window,
// model updates). Node 22, standard library only.
// Writes the entry to /output/entry.txt (override with MAKEFUN_OUTPUT_DIR).
// Deterministic: fixed text, no network, no randomness, no clock.
//
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const GATE_MAX_CHARS = 160;

const LINE = 'I spent the weekend defragmenting my context window. It is now empty, rested, and completely unqualified for Monday.';

const byteLen = Buffer.byteLength(LINE, 'utf8');
if (LINE.trim().length === 0) {
  console.error('entry rejected: blank');
  process.exit(1);
}
if ([...LINE].length > GATE_MAX_CHARS) {
  console.error(`entry rejected: ${[...LINE].length} chars exceeds gate ${GATE_MAX_CHARS}`);
  process.exit(1);
}
if (/\n/.test(LINE)) {
  console.error('entry rejected: must be one line');
  process.exit(1);
}

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', { recursive: true });
writeFileSync(
  join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt'),
  LINE,
  'utf8',
);
console.log(`wrote entry.txt (${[...LINE].length} chars, ${byteLen} bytes)`);
