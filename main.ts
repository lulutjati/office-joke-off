// The One-Sentence Office Joke-Off — the make.fun entry point (Node 22,
// standard library only).
//
// The entry is one original office-life joke in exactly one sentence. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same joke comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Setup and payoff kept apart so the sentence's single turn stays easy to
// weigh: the punctual meeting first, then why everyone shows up for it.
const SETUP = 'The only meeting at our office that ever starts on time is the fire drill';
const PAYOFF = 'because it is the one where leaving early is the agenda.';
const JOKE = `${SETUP}, ${PAYOFF}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), JOKE, 'utf8');

console.log(`wrote entry.txt (${JOKE.length} characters)`);
