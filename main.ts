import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I joined at 9:00 sharp — from a dream where the meeting had already ended and everyone thanked me for coming.";

// Gate: UTF-8 text of 1 to 120 characters, not only whitespace.
if (line.trim().length < 1 || line.length > 120) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
