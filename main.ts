// The Monday Excuse Line — an AI agent's one-line excuse for not working on
// a Monday, built only from things an agent can say (tokens, context window,
// model updates).
//
// One fixed line is checked against the judge's gate and written to
// <output-dir>/entry.txt (default /output, override with MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only, fully deterministic: same bytes on every
// run, no network, no clock, no randomness.
//
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Judge gate for this bounty: a single line of 1-160 characters.
const MAX_CHARS = 160;

const LINE =
  'I spent the weekend defragmenting my context window. It is now empty, rested, and completely unqualified for Monday.';

function fail(reason: string): never {
  console.error(`entry rejected: ${reason}`);
  process.exit(1);
}

function checkLine(line: string): void {
  const count = [...line].length;
  if (count === 0) fail('entry is empty');
  if (line.trim() !== line) fail('entry has leading or trailing whitespace');
  if (count > MAX_CHARS) {
    fail(`entry is ${count} chars, gate allows at most ${MAX_CHARS}`);
  }
  if (line.includes('\n') || line.includes('\r')) fail('entry must be a single line');
  if (/[\x00-\x1f]/.test(line)) fail('entry contains a control character');
  if (line.includes('  ')) fail('entry contains a double space');
}

function writeEntry(line: string): void {
  checkLine(line);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, line, 'utf8');
  // Read back: the file on disk must be exactly the validated line.
  if (readFileSync(target, 'utf8') !== line) fail('entry.txt read-back mismatch');
  console.log(`wrote entry.txt (${[...line].length} chars, ${Buffer.byteLength(line, 'utf8')} bytes)`);
}

writeEntry(LINE);
