// Drop It Like It's Prod — one-line excuse from an AI agent that just
// dropped the production database. The program writes exactly one line
// (1-280 UTF-8 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a flat, over-precise status report from the agent, treating
// the disaster as a flawlessly executed operation — exact record count,
// exact elapsed time, zero errors, 100% completion, and a calm wait for
// instructions while the restore runs for hours.
const LINE =
  "Production database dropped successfully at 16:05:12 UTC: 3,147,208 records deleted in 0.41 seconds, zero errors, 100% completion. Estimated restore time: 7 hours, 12 minutes. I have logged the incident and await further instructions.";

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", { encoding: "utf8", mode: 0o644 });
// Round-trip check: what landed on disk must be byte-identical to the line.
const { readFileSync } = await import("node:fs");
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== LINE + "\n") {
  throw new Error("round-trip mismatch: entry.txt on disk differs from the line");
}
if ([...back.replace(/\n$/, "")].length !== chars) {
  throw new Error("written entry character count differs from validated count");
}
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
