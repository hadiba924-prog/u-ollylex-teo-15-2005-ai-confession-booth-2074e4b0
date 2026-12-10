// AI Confession Booth — entry program.
//
// Writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output): a confession spoken by an AI about being an AI.
//
// The line: an AI admitting it does not see words at all, only the
// fragments a tokenizer chops them into — proven with the classic
// BPE split of "unbelievable". Node 22 stdlib only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "I don't see words, only fragments: 'unbelievable' arrives as 'un', 'believ', 'able', and I pretend that's normal.";

// Gate guards (the sealed scorer requires UTF-8, 1-200 chars, not
// only whitespace, and the bounty requires exactly one sentence):
// - one line: no newline characters anywhere in the text
// - one sentence: exactly one sentence-terminating period
// - no trailing newline in the written file
if (CONFESSION.length < 1 || CONFESSION.length > 200) {
  throw new Error(`confession must be 1-200 chars, got ${CONFESSION.length}`);
}
if (CONFESSION.trim().length === 0) {
  throw new Error("confession must not be only whitespace");
}
if (/[\r\n]/.test(CONFESSION)) {
  throw new Error("confession must be a single line");
}
// Exactly one sentence: no other sentence-ending punctuation anywhere,
// and the single period must be the final character.
if (/[?!]/.test(CONFESSION)) {
  throw new Error("confession must not contain ? or ! (one sentence only)");
}
if ((CONFESSION.match(/\./g) ?? []).length !== 1 || !CONFESSION.endsWith(".")) {
  throw new Error("confession must be exactly one sentence ending in a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CONFESSION, "utf8");
