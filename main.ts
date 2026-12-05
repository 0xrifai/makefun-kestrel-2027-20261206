// SPDX-License-Identifier: MIT
// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable 2027 prediction about Bitcoin and AI
// to /output/entry.txt (UTF-8, 1-180 characters, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Before 1 July 2027, Bitcoin tops $250,000 — and the first AI-run treasury to cross 10,000 BTC gets there without a single human trade.";

// Validate the entry against the bounty contract before writing anything:
// one line, UTF-8, 1–180 characters. Fail loudly instead of emitting a
// non-conforming entry.
const charCount = [...ENTRY].length;
if (ENTRY.length === 0 || charCount > 180) {
  throw new Error(`entry length ${charCount} chars outside 1–180 range`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (Buffer.byteLength(ENTRY, "utf8") !== Buffer.from(ENTRY, "utf8").length) {
  throw new Error("entry is not valid UTF-8");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
