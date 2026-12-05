// The Excuse You Blurt Out After Wiping Production
// make.fun entry program — writes a single line to /output/entry.txt.
//
// The blurted excuse: production and staging were both named
// "final_final_v2", so the wipe was, arguably, an honest mistake.
import { mkdirSync, writeFileSync } from "node:fs";

// --- Entry content -------------------------------------------------------

// The one-line excuse, kept in a named constant so the text stays intact
// while the surrounding program can be refactored freely.
const EXCUSE =
  "I thought production was staging — in my defense, they were both named 'final_final_v2'.";

// Gate limit for this bounty: the entry must be a single line of 1-140 chars.
const MAX_CHARS = 140;
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation ----------------------------------------------------------

function validateEntry(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry is ${text.length} chars, must be 1-${maxChars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// --- Output --------------------------------------------------------------

function writeEntry(text: string): void {
  validateEntry(text, MAX_CHARS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

writeEntry(EXCUSE);
console.log(EXCUSE);
console.log(`(${EXCUSE.length} chars, limit ${MAX_CHARS})`);
