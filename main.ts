// Where the GPS Finally Gives Up — make.fun entry.
// Writes the one line a GPS says out loud at the moment it finally
// gives up on you, to /output/entry.txt.
// Node 22, stdlib only. No network, no randomness, no clock reads:
// every run writes the same line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry, in the GPS's own flat, faintly passive-aggressive voice.
// It has guided the driver past the same cow three times, and it quits —
// handing navigation to the cow, who has herself stopped mooing at the driver.
const LINE =
  "I guided you past the same cow three times. I quit — she knows the way home, and she has stopped mooing at you.";

// The gate (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space, a single line.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not have leading or trailing white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`Wrote ${chars.length} characters, 1 line`);
