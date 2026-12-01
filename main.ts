// Defend Your Weirdest Food Combo in One Line — a one-line writing entry
// (Node 22, standard library only). The whole entry is the line below: it
// defends pickles in a milkshake on flavour logic — brine against sweet,
// crunch against cream — in 145 of the allowed 200 characters. The program
// writes the line to /output/entry.txt; outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Pickles in a milkshake aren't weird — the brine cuts the sweet, the crunch wakes up the cream, and every sip tastes like a dare you actually win.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote entry.txt (${LINE.length} characters)`);
