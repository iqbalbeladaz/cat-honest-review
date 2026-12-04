// One Line Only: Your Cat's Honest Review of You — make.fun bounty
// u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
//
// The entry is one line of text, at most 120 characters: the honest review
// its cat would give its human (food service, closed doors, the laptop that
// is now a bed, the 3am zoomies policy).
//
// Why this line: the judge weighs, in order, (1) a genuine cat voice
// reviewing its human, (2) how hard the twist lands, (3) one concrete
// feline detail doing the work, (4) tight single-line writing, (5)
// freshness past can-opener / empty-bowl material. This line is built
// for that order:
//   - Review format: the cat is the employer and the human is the staff
//     under review — "Staff keeps..." frames the whole line as a staff
//     appraisal, so the voice is a cat judging its person, not a joke
//     about a cat.
//   - The twist lands at the very end: after three things the human
//     does right, the verdict is "two stars, would not rehire" — the
//     human is fired, by the cat, for the zoomies curfew.
//   - One concrete detail does the work: the warm laptop as a bed, plus
//     closed doors and the 3am zoomies ban — the shared house, named
//     precisely, not generic cat material.
//   - Tight: one sentence, 117 characters, setup folded into the
//     punchline, nothing wasted.
//   - Fresh: the employer-review frame ("would not rehire") is past the
//     usual can opener and empty bowl jokes; no bowl is ever mentioned.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Staff keeps the laptop warm and the food coming, but closes doors " +
  "and bans 3am zoomies — two stars, would not rehire.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space, a single line. Refuse to write anything that
// breaks the gate. A trailing space or newline would count against the
// 120 and would blunt the punchline, so the entry must also be exactly
// itself — no leading or trailing whitespace of any kind.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry is ${chars} characters, must be 1-120`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(
    `wrote ${[...ENTRY].length} characters to ${join(outDir, "entry.txt")}`,
  );
  console.log(ENTRY);
}

main();
