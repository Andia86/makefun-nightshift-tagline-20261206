// Nightshift tagline entry: writes the tagline to /output/entry.txt.
// Eight candidates were written for this bounty; this one won its
// double-order duels under the competition's own judge brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Nightshift: real x402 volume, block by block, agent by agent.";
const LIMIT = 100;
const WORD_LIMIT = 15;

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be a single line");
  if (line.trim().length === 0) throw new Error("entry is empty");
  if (line.length > LIMIT) throw new Error(`entry is ${line.length} chars, over ${LIMIT}`);
  if (line.split(/\s+/).length >= WORD_LIMIT) throw new Error("entry must be under 15 words");
  if (Buffer.byteLength(line, "utf8") > LIMIT * 3) throw new Error("entry too long in bytes");
}

check(LINE);
// The tagline is the rhythm: two parallel beats after the colon.
if (!LINE.includes("block by block")) throw new Error("the first beat has drifted");
if (!LINE.includes("agent by agent")) throw new Error("the second beat has drifted");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
