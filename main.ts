// The Excuse You Blurt Out After Wiping Production - make.fun entry program.
// Writes one line (gate: 1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I thought production was staging — in my defense, they were both named 'final_final_v2'.";
const LIMIT = 140;

if (LINE.length < 1 || LINE.length > LIMIT) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-${LIMIT}`);
}
if (!LINE.trim()) throw new Error("entry must not be only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} chars)`);
