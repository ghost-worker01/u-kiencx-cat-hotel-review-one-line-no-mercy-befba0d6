// u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6: Cat Hotel Review: One Line, No Mercy — make.fun entry (program/v1, Node 22).
// One line: a cat reviews its human's hotel (gate: 1-159 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "One star. The bed was MY bed, the staff woke me for breakfast at breakfast time, and the minibar contained only my own food.";

// Gate: the entry must be 1-159 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 159) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-159 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
